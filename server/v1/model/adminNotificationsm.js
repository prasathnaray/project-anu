const { randomUUID } = require('crypto');
const client = require('../utils/conn');
const { ROLES, HttpError, isSuperAdmin, requireRole, requireInstitution } = require('../Auth/authorization');

let tableEnsured = false;

const ensureAdminNotificationsTable = async () => {
    if (tableEnsured) return;
    await client.query(`
        CREATE TABLE IF NOT EXISTS public.admin_activity_notifications (
            notification_id uuid PRIMARY KEY,
            centre_id uuid,
            actor_email character varying(255) NOT NULL,
            actor_name character varying(255),
            actor_role integer NOT NULL,
            event_type character varying(80) NOT NULL,
            title character varying(255) NOT NULL,
            message text NOT NULL,
            entity_type character varying(60),
            entity_id character varying(120),
            metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
            is_read boolean NOT NULL DEFAULT false,
            created_at timestamp with time zone NOT NULL DEFAULT now()
        );
        CREATE INDEX IF NOT EXISTS idx_admin_activity_notifications_centre_created
            ON public.admin_activity_notifications (centre_id, created_at DESC);
    `);
    tableEnsured = true;
};

const resolveActorName = async (requester) => {
    if (requester?.user_name) return String(requester.user_name).trim();
    if (!requester?.user_mail) return 'Instructor';
    try {
        const res = await client.query(
            'SELECT user_name FROM public.user_data WHERE LOWER(TRIM(user_email)) = LOWER(TRIM($1)) LIMIT 1',
            [requester.user_mail]
        );
        return res.rows?.[0]?.user_name || requester.user_mail;
    } catch (_) {
        return requester.user_mail;
    }
};

const notifyAdminOfInstructorAction = async (requester, payload = {}) => {
    try {
        if (!requester?.user_mail || Number(requester.role) !== ROLES.TUTOR) {
            return null;
        }
        await ensureAdminNotificationsTable();
        const centreId = payload.centreId || requester.centre_id || null;
        const actorName = await resolveActorName(requester);
        const notificationId = randomUUID();
        const eventType = String(payload.eventType || 'cluster_activity');
        const title = String(payload.title || 'Instructor activity');
        const message = String(payload.message || `${actorName} updated a cluster.`);
        const metadata = payload.metadata && typeof payload.metadata === 'object' ? payload.metadata : {};

        await client.query(
            `INSERT INTO public.admin_activity_notifications (
                notification_id, centre_id, actor_email, actor_name, actor_role,
                event_type, title, message, entity_type, entity_id, metadata
             ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb)`,
            [
                notificationId,
                centreId,
                requester.user_mail,
                actorName,
                Number(requester.role),
                eventType,
                title,
                message,
                payload.entityType || null,
                payload.entityId ? String(payload.entityId) : null,
                JSON.stringify(metadata)
            ]
        );
        return notificationId;
    } catch (err) {
        console.warn('Admin notification skipped:', err.message);
        return null;
    }
};

const listAdminNotifications = async (requester) => {
    requireRole(requester, [ROLES.SUPER_ADMIN, ROLES.INSTITUTION_ADMIN]);
    await ensureAdminNotificationsTable();
    if (isSuperAdmin(requester)) {
        const result = await client.query(
            `SELECT * FROM public.admin_activity_notifications
             ORDER BY created_at DESC
             LIMIT 50`
        );
        return result.rows || [];
    }
    const centreId = requireInstitution(requester);
    const result = await client.query(
        `SELECT * FROM public.admin_activity_notifications
         WHERE centre_id = $1
         ORDER BY created_at DESC
         LIMIT 50`,
        [centreId]
    );
    return result.rows || [];
};

const markAdminNotificationRead = async (requester, notificationId) => {
    requireRole(requester, [ROLES.SUPER_ADMIN, ROLES.INSTITUTION_ADMIN]);
    if (!notificationId) throw new HttpError(400, 'notification_id is required.');
    await ensureAdminNotificationsTable();
    if (isSuperAdmin(requester)) {
        await client.query(
            `UPDATE public.admin_activity_notifications
             SET is_read = true
             WHERE notification_id = $1::uuid`,
            [notificationId]
        );
        return { updated: true };
    }
    const centreId = requireInstitution(requester);
    await client.query(
        `UPDATE public.admin_activity_notifications
         SET is_read = true
         WHERE notification_id = $1::uuid AND centre_id = $2`,
        [notificationId, centreId]
    );
    return { updated: true };
};

const markAllAdminNotificationsRead = async (requester) => {
    requireRole(requester, [ROLES.SUPER_ADMIN, ROLES.INSTITUTION_ADMIN]);
    await ensureAdminNotificationsTable();
    if (isSuperAdmin(requester)) {
        await client.query(
            `UPDATE public.admin_activity_notifications
             SET is_read = true
             WHERE is_read = false`
        );
        return { updated: true };
    }
    const centreId = requireInstitution(requester);
    await client.query(
        `UPDATE public.admin_activity_notifications
         SET is_read = true
         WHERE centre_id = $1 AND is_read = false`,
        [centreId]
    );
    return { updated: true };
};

module.exports = {
    ensureAdminNotificationsTable,
    notifyAdminOfInstructorAction,
    listAdminNotifications,
    markAdminNotificationRead,
    markAllAdminNotificationsRead
};
