const { randomUUID } = require('crypto');
const client = require('../utils/conn');
const { ROLES } = require('../Auth/authorization');
const { notifyAdminOfInstructorAction } = require('./adminNotificationsm');
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const ensureClusterTables = async (requester = null) => {
    try {
        await client.query(`
            DO $$
            BEGIN
                IF EXISTS (
                    SELECT 1 FROM information_schema.columns 
                    WHERE table_schema = 'public' 
                      AND table_name = 'clusters' 
                      AND column_name = 'cluster_id' 
                      AND data_type = 'uuid'
                ) THEN
                    ALTER TABLE public.cluster_volumes DROP CONSTRAINT IF EXISTS cluster_volumes_cluster_id_fkey;
                    ALTER TABLE public.clusters ALTER COLUMN cluster_id TYPE varchar(100) USING cluster_id::varchar(100);
                    ALTER TABLE public.cluster_volumes ALTER COLUMN cluster_id TYPE varchar(100) USING cluster_id::varchar(100);
                    ALTER TABLE public.cluster_volumes ADD CONSTRAINT cluster_volumes_cluster_id_fkey 
                        FOREIGN KEY (cluster_id) REFERENCES public.clusters(cluster_id) ON DELETE CASCADE;
                END IF;

                IF EXISTS (
                    SELECT 1 FROM information_schema.columns 
                    WHERE table_schema = 'public' 
                      AND table_name = 'clusters' 
                      AND column_name = 'owner_centre_id' 
                      AND is_nullable = 'NO'
                ) THEN
                    ALTER TABLE public.clusters ALTER COLUMN owner_centre_id DROP NOT NULL;
                END IF;

                IF EXISTS (
                    SELECT 1 FROM information_schema.columns 
                    WHERE table_schema = 'public' 
                      AND table_name = 'clusters' 
                      AND column_name = 'planes' 
                      AND data_type IN ('text', 'character varying')
                ) THEN
                    ALTER TABLE public.clusters ALTER COLUMN planes TYPE jsonb USING (
                        CASE 
                            WHEN planes IS NULL OR trim(planes::text) = '' THEN '[]'::jsonb
                            WHEN trim(planes::text) ~ '^\s*\[.*\]\s*$' THEN trim(planes::text)::jsonb
                            ELSE jsonb_build_array(trim(planes::text))
                        END
                    );
                END IF;

                IF EXISTS (
                    SELECT 1 FROM information_schema.columns 
                    WHERE table_schema = 'public' 
                      AND table_name = 'clusters' 
                      AND column_name = 'measurements' 
                      AND data_type IN ('text', 'character varying')
                ) THEN
                    ALTER TABLE public.clusters ALTER COLUMN measurements TYPE jsonb USING (
                        CASE 
                            WHEN measurements IS NULL OR trim(measurements::text) = '' THEN '[]'::jsonb
                            WHEN trim(measurements::text) ~ '^\s*\[.*\]\s*$' THEN trim(measurements::text)::jsonb
                            ELSE jsonb_build_array(trim(measurements::text))
                        END
                    );
                END IF;
            END $$;

            CREATE TABLE IF NOT EXISTS public.clusters (
                cluster_id varchar(100) PRIMARY KEY,
                cluster_name character varying(255) NOT NULL,
                fetal_presentation character varying(100),
                planes jsonb NOT NULL DEFAULT '[]'::jsonb,
                measurements jsonb NOT NULL DEFAULT '[]'::jsonb,
                owner_scope text NOT NULL DEFAULT 'institution',
                owner_centre_id uuid,
                created_by character varying(100) NOT NULL,
                created_at timestamp without time zone NOT NULL DEFAULT now(),
                updated_at timestamp without time zone NOT NULL DEFAULT now()
            );
            CREATE TABLE IF NOT EXISTS public.cluster_volumes (
                cluster_id varchar(100) NOT NULL REFERENCES public.clusters(cluster_id) ON DELETE CASCADE,
                volume_id uuid NOT NULL REFERENCES public.volumes(volume_id) ON DELETE CASCADE,
                PRIMARY KEY (cluster_id, volume_id)
            );
            CREATE TABLE IF NOT EXISTS public.cluster_recordings (
                cluster_id varchar(100) NOT NULL REFERENCES public.clusters(cluster_id) ON DELETE CASCADE,
                recording_id uuid NOT NULL REFERENCES public.vol_recordings(recording_id) ON DELETE CASCADE,
                created_at timestamp without time zone NOT NULL DEFAULT now(),
                PRIMARY KEY (cluster_id, recording_id)
            );
            CREATE TABLE IF NOT EXISTS public.cluster_tutors (
                cluster_id varchar(100) NOT NULL REFERENCES public.clusters(cluster_id) ON DELETE CASCADE,
                tutor_email character varying(255) NOT NULL,
                assigned_at timestamp without time zone NOT NULL DEFAULT now(),
                PRIMARY KEY (cluster_id, tutor_email)
            );
            CREATE TABLE IF NOT EXISTS public.cluster_volume_transforms (
                cluster_id varchar(100) NOT NULL REFERENCES public.clusters(cluster_id) ON DELETE CASCADE,
                source_volume_id uuid NOT NULL REFERENCES public.volumes(volume_id) ON DELETE CASCADE,
                transformed_volume_id uuid NOT NULL REFERENCES public.volumes(volume_id) ON DELETE CASCADE,
                transformed_by character varying(255) NOT NULL,
                transformed_at timestamp without time zone NOT NULL DEFAULT now(),
                PRIMARY KEY (cluster_id, transformed_volume_id)
            );
            CREATE INDEX IF NOT EXISTS idx_clusters_owner ON public.clusters(owner_scope, owner_centre_id);
            ALTER TABLE public.clusters ADD COLUMN IF NOT EXISTS planes jsonb NOT NULL DEFAULT '[]'::jsonb;
            ALTER TABLE public.clusters ADD COLUMN IF NOT EXISTS measurements jsonb NOT NULL DEFAULT '[]'::jsonb;
            ALTER TABLE public.clusters ADD COLUMN IF NOT EXISTS updated_by character varying(255);
            ALTER TABLE public.clusters ADD COLUMN IF NOT EXISTS updated_by_role integer;
            CREATE INDEX IF NOT EXISTS idx_cluster_volumes_volume ON public.cluster_volumes(volume_id);
            CREATE INDEX IF NOT EXISTS idx_cluster_recordings_cluster ON public.cluster_recordings(cluster_id);
            CREATE INDEX IF NOT EXISTS idx_cluster_recordings_recording ON public.cluster_recordings(recording_id);
        `);

        // Runtime setup must never seed or overwrite institution data.
    } catch (err) {
        console.error('ensureClusterTables error:', err);
    }
};

const DEFAULT_CLUSTER_SCOPE_SQL = (alias) =>
    `${alias}.owner_scope = 'super_admin' OR ${alias}.owner_centre_id IS NULL OR LOWER(TRIM(COALESCE(${alias}.owner_scope, ''))) IN ('default', 'global', 'public')`;

const clusterReadScope = (requester, alias = 'c', parameterNumber = 1) => {
    if (!requester) return null;
    const role = Number(requester.role);
    if (role === ROLES.SUPER_ADMIN) {
        return {
            clause: `1=1`,
            params: []
        };
    }
    if (![ROLES.INSTITUTION_ADMIN, ROLES.TUTOR].includes(role)) return null;
    if (!requester.centre_id) {
        if (role === ROLES.TUTOR) {
            return {
                clause: `(${DEFAULT_CLUSTER_SCOPE_SQL(alias)})`,
                params: []
            };
        }
        return null;
    }
    return {
        clause: `((${alias}.owner_scope = 'institution' AND ${alias}.owner_centre_id = $${parameterNumber}) OR ${DEFAULT_CLUSTER_SCOPE_SQL(alias)})`,
        params: [requester.centre_id]
    };
};

const clusterWriteScope = (requester, alias = 'c', parameterNumber = 1) => {
    const role = Number(requester?.role);
    if (role === ROLES.SUPER_ADMIN) return { clause: '1=1', params: [] };
    if (role !== ROLES.INSTITUTION_ADMIN || !requester.centre_id) return null;
    return { clause: `${alias}.owner_scope = 'institution' AND ${alias}.owner_centre_id = $${parameterNumber}`, params: [requester.centre_id] };
};

const clusterUpdateScope = (requester, alias = 'c', parameterNumber = 1) => {
    const role = Number(requester?.role);
    if (role === ROLES.SUPER_ADMIN) return { clause: '1=1', params: [] };
    if (![ROLES.INSTITUTION_ADMIN, ROLES.TUTOR].includes(role) || !requester.centre_id) return null;
    return { clause: `${alias}.owner_scope = 'institution' AND ${alias}.owner_centre_id = $${parameterNumber}`, params: [requester.centre_id] };
};

const validTutorEmails = async (db, centreId, emails) => {
    if (!Array.isArray(emails) || emails.some(email => typeof email !== 'string' || !email.trim())) return null;
    const unique = [...new Set(emails.map(email => email.trim()))];
    if (!unique.length) return unique;
    if (!centreId) return null;
    const result = await db.query(`SELECT user_email FROM public.user_data WHERE user_email = ANY($1::text[]) AND user_role = '102' AND centre_id = $2`, [unique, centreId]);
    return result.rows.length === unique.length ? unique : null;
};

const getClusterTutorsModel = async (requester) => {
    const role = Number(requester?.role);
    if (role !== ROLES.INSTITUTION_ADMIN || !requester?.centre_id) return { code: 403, message: 'Only center administrators can assign tutors.' };
    await ensureClusterTables(requester);
    const result = await client.query(`SELECT user_email, user_name FROM public.user_data WHERE user_role = '102' AND centre_id = $1 ORDER BY user_name`, [requester.centre_id]);
    return { code: 200, data: result.rows };
};

const transformClusterVolumeModel = async (requester, clusterId, sourceVolumeId) => {
    if (Number(requester?.role) !== ROLES.TUTOR || !requester?.centre_id || !requester?.user_mail || !UUID_REGEX.test(sourceVolumeId || '')) {
        return { code: 403, message: 'Only instructors can transform cluster volumes.' };
    }
    await ensureClusterTables(requester);
    const db = await client.connect();
    let copyId;
    try {
        await db.query('BEGIN');
        const source = await db.query(`SELECT v.volume_id FROM public.clusters c
            JOIN public.cluster_volumes cv ON cv.cluster_id = c.cluster_id AND cv.volume_id = $2::uuid
            JOIN public.volumes v ON v.volume_id = cv.volume_id
              AND ((v.owner_scope = 'institution' AND v.owner_centre_id = $3) OR v.owner_scope = 'super_admin' OR v.owner_centre_id IS NULL)
            WHERE c.cluster_id = $1
              AND ((c.owner_scope = 'institution' AND c.owner_centre_id = $3) OR ${DEFAULT_CLUSTER_SCOPE_SQL('c')})
              AND v.ownership_review_required = false FOR UPDATE OF c`,
            [clusterId, sourceVolumeId, requester.centre_id]);
        if (!source.rows.length) {
            await db.query('ROLLBACK');
            return { code: 404, message: 'Cluster volume not found.' };
        }
        const copied = await db.query(`INSERT INTO public.volumes
            (volume_type, measurements, plane, volume_name, volume_ga, volume_fetal_presentation,
             trimester, description, volume_file, added_by, uploader_role, owner_scope,
             owner_centre_id, status, ownership_review_required, maternal_age)
            SELECT volume_type, measurements, plane, volume_name || ' (Tutor transform)', volume_ga,
                   volume_fetal_presentation, trimester, description, volume_file, $2, 102,
                   'institution', $3::uuid, true, false, maternal_age
            FROM public.volumes WHERE volume_id = $1::uuid RETURNING volume_id`,
            [sourceVolumeId, requester.user_mail, requester.centre_id]);
        copyId = copied.rows[0].volume_id;
        await db.query('INSERT INTO public.cluster_volumes (cluster_id, volume_id) VALUES ($1, $2)', [clusterId, copyId]);
        await db.query(`INSERT INTO public.cluster_volume_transforms
            (cluster_id, source_volume_id, transformed_volume_id, transformed_by)
            VALUES ($1, $2::uuid, $3::uuid, $4)`, [clusterId, sourceVolumeId, copyId, requester.user_mail]);
        await db.query('COMMIT');
    } catch (err) {
        await db.query('ROLLBACK');
        throw err;
    } finally {
        db.release();
    }
    await notifyAdminOfInstructorAction(requester, {
        eventType: 'cluster_volume_transformed',
        title: 'Cluster volume transformed',
        message: `Instructor ${requester.user_mail} created a transformed volume copy (${sourceVolumeId}) in cluster ${clusterId}.`,
        entityType: 'cluster',
        entityId: clusterId,
        metadata: { cluster_id: clusterId, source_volume_id: sourceVolumeId, transformed_volume_id: copyId }
    });
    try {
        const { volumeConversionModel } = require('./Volumem');
        const conversion = await volumeConversionModel(requester, copyId);
        return { code: 200, data: { volume_id: copyId, source_volume_id: sourceVolumeId,
            status: conversion.code === 200 ? conversion.status : 'FAILED',
            message: conversion.code === 200 ? null : conversion.message } };
    } catch (err) {
        return { code: 200, data: { volume_id: copyId, source_volume_id: sourceVolumeId,
            status: 'FAILED', message: err.message } };
    }
};

const clusterSelect = `
    SELECT c.cluster_id, c.cluster_name, c.fetal_presentation, c.planes, c.measurements,
           c.owner_scope, c.owner_centre_id, c.created_by, c.created_at, c.updated_at,
           (SELECT cud.user_name FROM public.user_data cud WHERE LOWER(TRIM(cud.user_email)) = LOWER(TRIM(c.created_by)) LIMIT 1) AS created_by_name,
           (SELECT cud.user_role FROM public.user_data cud WHERE LOWER(TRIM(cud.user_email)) = LOWER(TRIM(c.created_by)) LIMIT 1) AS created_by_role,
           c.updated_by, c.updated_by_role,
           (SELECT upd.user_name FROM public.user_data upd WHERE LOWER(TRIM(upd.user_email)) = LOWER(TRIM(c.updated_by)) LIMIT 1) AS updated_by_name,
           (SELECT COALESCE(jsonb_agg(ct.tutor_email ORDER BY ct.tutor_email), '[]'::jsonb) FROM public.cluster_tutors ct WHERE ct.cluster_id = c.cluster_id) AS tutor_emails,
           COALESCE(jsonb_agg(jsonb_build_object(
               'volume_id', v.volume_id,
               'volume_name', v.volume_name,
               'volume_type', v.volume_type,
               'volume_fetal_presentation', v.volume_fetal_presentation,
               'trimester', v.trimester,
               'volume_ga', v.volume_ga,
               'status', v.status,
               'conversion_process_status', v.conversion_process_status,
               'volume_file', v.volume_file,
               'started_at', vcl.started_at,
               'conversion_completion', vcl.conversion_completion,
               'completed_at', vcl.completed_at,
               'output_file', vcl.output_file,
               'placed_url', vp.placed_url,
               'transformed_from', cvt.source_volume_id,
               'transformed_by', cvt.transformed_by,
               'transformed_at', cvt.transformed_at,
               'added_by', v.added_by,
               'added_by_name', (SELECT vud.user_name FROM public.user_data vud WHERE LOWER(TRIM(vud.user_email)) = LOWER(TRIM(v.added_by)) LIMIT 1)
           ) ORDER BY v.volume_name) FILTER (WHERE v.volume_id IS NOT NULL), '[]'::jsonb) AS volumes
    FROM public.clusters c
    LEFT JOIN public.cluster_volumes cv ON cv.cluster_id = c.cluster_id
    LEFT JOIN public.cluster_volume_transforms cvt ON cvt.cluster_id = cv.cluster_id AND cvt.transformed_volume_id = cv.volume_id
    LEFT JOIN public.volumes v ON v.volume_id = cv.volume_id
    LEFT JOIN public.volume_conv_logs vcl ON vcl.volume_id = v.volume_id
    LEFT JOIN public.volume_placements vp ON vp.volume_id = v.volume_id
`;

const getClustersModel = async (requester) => {
    const scope = clusterReadScope(requester);
    if (!scope) return { code: 403, message: 'Only Institution Admins can view cluster data.' };
    await ensureClusterTables(requester);
    const result = await client.query(`${clusterSelect}
        WHERE ${scope.clause}
        GROUP BY c.cluster_id
        ORDER BY c.created_at DESC;`, scope.params);
    return { code: 200, data: result.rows };
};

const getClusterByIdModel = async (requester, clusterId) => {
    const scope = clusterReadScope(requester, 'c', 2);
    if (!scope) return { code: 403, message: 'Only Institution Admins can view cluster data.' };
    await ensureClusterTables(requester);
    const result = await client.query(`${clusterSelect}
        WHERE c.cluster_id = $1 AND ${scope.clause}
        GROUP BY c.cluster_id;`, [clusterId, ...scope.params]);
    if (result.rows.length === 0) return { code: 404, message: 'Cluster not found.' };
    return { code: 200, data: result.rows[0] };
};

const getClusterRecordingsModel = async (requester, clusterId, recordingType = null) => {
    const scope = clusterReadScope(requester, 'c', 2);
    if (!scope) return { code: 403, message: 'Only Institution Admins can view cluster recordings.' };
    await ensureClusterTables(requester);
    const query = `
        SELECT vr.recording_id, vr.recording_name, vr.recording_type,
               vr.volume_id, v.volume_name,
               jsonb_array_length(COALESCE(vr.rec_files, '[]'::jsonb)) AS recording_count,
               jsonb_array_length(COALESCE(vr.audio_files, '[]'::jsonb)) AS audio_count,
               jsonb_array_length(COALESCE(vr.image_files, '[]'::jsonb)) AS image_count,
               (vr.manifest_file IS NOT NULL AND vr.manifest_file <> '') AS has_manifest,
               vr.rec_files, vr.audio_files, vr.image_files, vr.manifest_file,
               vr.created_at, vr.created_by, COALESCE(ud.user_name, vr.created_by) AS creator_name
        FROM public.cluster_recordings cr
        JOIN public.vol_recordings vr ON vr.recording_id = cr.recording_id
        JOIN public.clusters c ON c.cluster_id = cr.cluster_id
        LEFT JOIN public.volumes v ON v.volume_id = vr.volume_id
        LEFT JOIN public.user_data ud ON ud.user_email = vr.created_by
        WHERE c.cluster_id = $1 AND ${scope.clause}
          ${recordingType ? `AND LOWER(TRIM(vr.recording_type)) LIKE $${scope.params.length + 2}` : ''}
        ORDER BY vr.created_at DESC NULLS LAST, vr.recording_id;
    `;
    const params = [clusterId, ...scope.params];
    if (recordingType) params.push(`${recordingType}%`);
    const result = await client.query(query, params);
    return { code: 200, data: result.rows };
};

const getClusterRecordingCountsModel = async (requester, clusterId = null) => {
    const scope = clusterReadScope(requester, 'c', 1);
    if (!scope) return { code: 403, message: 'Only Institution Admins can view cluster recording counts.' };
    await ensureClusterTables(requester);
    const query = `
        SELECT 
            c.cluster_id,
            c.cluster_name,
            COUNT(DISTINCT vr.recording_id) FILTER (
                WHERE LOWER(TRIM(vr.recording_type)) LIKE '%shadow%'
            )::int AS shadow_recording_count,
            COUNT(DISTINCT vr.recording_id) FILTER (
                WHERE LOWER(TRIM(vr.recording_type)) LIKE '%step%'
            )::int AS step_recording_count,
            COALESCE(
                jsonb_agg(DISTINCT step_files.file_url) FILTER (
                    WHERE step_files.file_url IS NOT NULL
                ),
                '[]'::jsonb
            ) AS step_recording_files,
            COALESCE(
                jsonb_agg(DISTINCT step_images.image_url) FILTER (
                    WHERE step_images.image_url IS NOT NULL
                ),
                '[]'::jsonb
            ) AS step_recording_images
        FROM public.clusters c
        LEFT JOIN public.cluster_recordings cr ON cr.cluster_id = c.cluster_id
        LEFT JOIN public.vol_recordings vr ON vr.recording_id = cr.recording_id
        LEFT JOIN LATERAL jsonb_array_elements_text(
            CASE WHEN jsonb_typeof(vr.rec_files) = 'array' THEN vr.rec_files ELSE '[]'::jsonb END
        ) AS step_files(file_url)
            ON LOWER(TRIM(vr.recording_type)) LIKE '%step%'
        LEFT JOIN LATERAL jsonb_array_elements_text(
            CASE WHEN jsonb_typeof(vr.image_files) = 'array' THEN vr.image_files ELSE '[]'::jsonb END
        ) AS step_images(image_url)
            ON LOWER(TRIM(vr.recording_type)) LIKE '%step%'
        WHERE ${scope.clause}
          ${clusterId ? `AND c.cluster_id = $${scope.params.length + 1}` : ''}
        GROUP BY c.cluster_id, c.cluster_name, c.created_at
        ORDER BY c.created_at DESC;
    `;
    const params = clusterId ? [...scope.params, clusterId] : scope.params;
    const result = await client.query(query, params);
    return { code: 200, data: result.rows };
};

const getClusterRecordingDownloadModel = async (requester, clusterId, recordingId) => {
    const scope = clusterReadScope(requester, 'c', 3);
    if (!scope) return null;
    await ensureClusterTables(requester);
    const query = `
        SELECT vr.recording_id, vr.rec_files, vr.audio_files,
               vr.image_files, vr.manifest_file, vr.volume_id
        FROM public.cluster_recordings cr
        JOIN public.vol_recordings vr ON vr.recording_id = cr.recording_id
        JOIN public.clusters c ON c.cluster_id = cr.cluster_id
        WHERE c.cluster_id = $1 AND vr.recording_id = $2 AND ${scope.clause}
        LIMIT 1;
    `;
    const result = await client.query(query, [clusterId, recordingId, ...scope.params]);
    return result.rows[0] || null;
};

const createClusterModel = async (requester, { cluster_id, cluster_name, fetal_presentation, planes, measurements, volume_ids, selected_volume_ids, volume_id, tutor_emails = [] }) => {
    const role = Number(requester?.role);
    if (![ROLES.INSTITUTION_ADMIN, ROLES.SUPER_ADMIN, ROLES.TUTOR].includes(role)) {
        return { code: 403, message: 'Only Institution Admins or Instructors can create clusters.' };
    }
    if ([ROLES.INSTITUTION_ADMIN, ROLES.TUTOR].includes(role) && !requester.centre_id) {
        return { code: 403, message: 'Your account is not linked to an institution.' };
    }
    if (!cluster_name || !cluster_name.trim()) {
        return { code: 400, message: 'cluster_name is required.' };
    }
    const normalizedPlanes = Array.isArray(planes) ? planes.filter(Boolean) : [];
    const normalizedMeasurements = Array.isArray(measurements) ? measurements.filter(Boolean) : [];
    if (!normalizedPlanes.length) {
        return { code: 400, message: 'planes is required.' };
    }
    if (cluster_id !== undefined) {
        return { code: 400, message: 'cluster_id is generated by the server. Use the edit endpoint to update a cluster.' };
    }
    const rawVolumeIds = volume_ids || selected_volume_ids || (volume_id ? [volume_id] : []);
    const cleanVolumeIds = (Array.isArray(rawVolumeIds) ? rawVolumeIds : [rawVolumeIds]).filter(Boolean);
    await ensureClusterTables(requester);
    const clusterId = `CLU-${randomUUID().toUpperCase()}`;
    const ownerScope = role === ROLES.SUPER_ADMIN ? 'super_admin' : 'institution';
    const centreId = requester.centre_id || (role === ROLES.SUPER_ADMIN ? null : '01c69bd1-d62e-483e-b09f-f14a2f0f43ed');

    const connection = await client.connect();
    try {
        await connection.query('BEGIN');
        const tutors = role === ROLES.TUTOR
            ? []
            : await validTutorEmails(connection, centreId, tutor_emails);
        if (!tutors) {
            await connection.query('ROLLBACK');
            return { code: 400, message: 'Select tutors from this center.' };
        }
        const inserted = await connection.query(`
            INSERT INTO public.clusters (
                cluster_id, cluster_name, fetal_presentation, planes, measurements,
                owner_scope, owner_centre_id, created_by, created_at, updated_at
            ) VALUES ($1, $2, $3, $4::jsonb, $5::jsonb, $6, $7, $8, NOW(), NOW())
            ON CONFLICT (cluster_id) DO NOTHING
            RETURNING cluster_id;
        `, [clusterId, cluster_name.trim(), fetal_presentation || null, JSON.stringify(normalizedPlanes), JSON.stringify(normalizedMeasurements), ownerScope, centreId, requester.user_mail || 'system']);

        if (inserted.rows.length === 0) {
            await connection.query('ROLLBACK');
            return { code: 409, message: 'Cluster ID conflict. Please retry creation.' };
        }

        for (const volId of cleanVolumeIds) {
            if (typeof volId === 'string' && UUID_REGEX.test(volId)) {
                await connection.query(`
                    INSERT INTO public.cluster_volumes (cluster_id, volume_id)
                    VALUES ($1, $2::uuid)
                    ON CONFLICT (cluster_id, volume_id) DO NOTHING;
                `, [clusterId, volId]);
            }
        }
        for (const email of tutors) await connection.query('INSERT INTO public.cluster_tutors (cluster_id, tutor_email) VALUES ($1, $2)', [clusterId, email]);
        await connection.query('COMMIT');
    } catch (err) {
        await connection.query('ROLLBACK');
        throw err;
    } finally {
        connection.release();
    }
    if (role === ROLES.TUTOR) {
        await notifyAdminOfInstructorAction(requester, {
            eventType: 'cluster_created',
            title: 'Cluster created',
            message: `Instructor ${requester.user_mail} created cluster "${cluster_name.trim()}".`,
            entityType: 'cluster',
            entityId: clusterId,
            metadata: { cluster_id: clusterId, cluster_name: cluster_name.trim() }
        });
    }
    return getClusterByIdModel(requester, clusterId);
};

const normalizeStringList = (value) => {
    if (Array.isArray(value)) return value.map((v) => String(v || '').trim()).filter(Boolean);
    if (typeof value === 'string') {
        try {
            const parsed = JSON.parse(value);
            if (Array.isArray(parsed)) return parsed.map((v) => String(v || '').trim()).filter(Boolean);
        } catch (_) {}
        return value.trim() ? [value.trim()] : [];
    }
    return [];
};

const formatListDiff = (label, beforeList, afterList) => {
    const beforeSet = new Set(beforeList);
    const afterSet = new Set(afterList);
    const added = afterList.filter((item) => !beforeSet.has(item));
    const removed = beforeList.filter((item) => !afterSet.has(item));
    if (!added.length && !removed.length) return null;
    const parts = [];
    if (added.length) parts.push(`added ${added.join(', ')}`);
    if (removed.length) parts.push(`removed ${removed.join(', ')}`);
    return `${label} (${parts.join('; ')})`;
};

const buildClusterChangeDetails = async ({ existingRow, beforeVolumes, input, afterVolumes }) => {
    const descriptions = [];
    const changes = {};

    if (input.cluster_name !== undefined) {
        const prev = String(existingRow?.cluster_name || '').trim();
        const next = String(input.cluster_name || '').trim();
        if (next && next !== prev) {
            descriptions.push(prev ? `cluster name ("${prev}" → "${next}")` : `cluster name ("${next}")`);
            changes.cluster_name = { from: prev || null, to: next };
        }
    }

    if (input.fetal_presentation !== undefined) {
        const prev = String(existingRow?.fetal_presentation || '').trim();
        const next = String(input.fetal_presentation || '').trim();
        if (next !== prev) {
            descriptions.push(`fetal presentation ("${prev || 'none'}" → "${next || 'none'}")`);
            changes.fetal_presentation = { from: prev || null, to: next || null };
        }
    }

    if (input.planes !== undefined) {
        const prevPlanes = normalizeStringList(existingRow?.planes);
        const nextPlanes = normalizeStringList(input.planes);
        const diff = formatListDiff('planes', prevPlanes, nextPlanes);
        if (diff) {
            descriptions.push(diff);
            changes.planes = { from: prevPlanes, to: nextPlanes };
        }
    }

    if (input.measurements !== undefined) {
        const prevMeasurements = normalizeStringList(existingRow?.measurements);
        const nextMeasurements = normalizeStringList(input.measurements);
        const diff = formatListDiff('measurements', prevMeasurements, nextMeasurements);
        if (diff) {
            descriptions.push(diff);
            changes.measurements = { from: prevMeasurements, to: nextMeasurements };
        }
    }

    if (afterVolumes !== undefined) {
        const prevIds = beforeVolumes.map((v) => String(v.volume_id));
        const nextIds = afterVolumes.map((v) => String(v));
        const addedIds = nextIds.filter((id) => !prevIds.includes(id));
        const removedIds = prevIds.filter((id) => !nextIds.includes(id));
        if (addedIds.length || removedIds.length) {
            const nameMap = new Map(beforeVolumes.map((v) => [String(v.volume_id), v.volume_name || String(v.volume_id)]));
            if (addedIds.length) {
                try {
                    const volRes = await client.query(
                        'SELECT volume_id, volume_name FROM public.volumes WHERE volume_id = ANY($1::uuid[])',
                        [addedIds]
                    );
                    for (const row of volRes.rows || []) {
                        nameMap.set(String(row.volume_id), row.volume_name || String(row.volume_id));
                    }
                } catch (_) {}
            }
            const parts = [];
            if (addedIds.length) parts.push(`added ${addedIds.map((id) => nameMap.get(id) || id).join(', ')}`);
            if (removedIds.length) parts.push(`removed ${removedIds.map((id) => nameMap.get(id) || id).join(', ')}`);
            descriptions.push(`volumes (${parts.join('; ')})`);
            changes.volumes = { from: prevIds, to: nextIds };
        }
    }

    return { descriptions, changes };
};

const updateClusterModel = async (requester, clusterId, { cluster_name, fetal_presentation, planes, measurements, volume_ids, selected_volume_ids, volume_id, tutor_emails }) => {
    const scope = clusterUpdateScope(requester, 'c', 2);
    if (!scope) return { code: 403, message: 'Only Institution Admins or Instructors can update clusters.' };
    const role = Number(requester?.role);
    await ensureClusterTables();
    const connection = await client.connect();
    let clusterLabel = cluster_name?.trim() || clusterId;
    let existingRow = null;
    let beforeVolumes = [];
    const rawUpdateVolumes = volume_ids !== undefined ? volume_ids : (selected_volume_ids !== undefined ? selected_volume_ids : (volume_id ? [volume_id] : undefined));
    const cleanUpdateVolumes = rawUpdateVolumes !== undefined
        ? (Array.isArray(rawUpdateVolumes) ? rawUpdateVolumes : [rawUpdateVolumes]).filter(Boolean)
        : undefined;
    try {
        await connection.query('BEGIN');
        const existing = await connection.query(
            `SELECT cluster_id, cluster_name, fetal_presentation, planes, measurements, owner_scope, owner_centre_id
             FROM public.clusters c WHERE c.cluster_id = $1 AND ${scope.clause} FOR UPDATE`,
            [clusterId, ...scope.params]
        );
        if (existing.rows.length === 0) {
            await connection.query('ROLLBACK');
            return { code: 404, message: 'Cluster not found.' };
        }
        existingRow = existing.rows[0];
        clusterLabel = cluster_name?.trim() || existingRow.cluster_name || clusterId;
        if (tutor_emails !== undefined && role !== ROLES.TUTOR) {
            const tutors = await validTutorEmails(connection, existingRow.owner_centre_id, tutor_emails);
            if (!tutors) {
                await connection.query('ROLLBACK');
                return { code: 400, message: 'Select tutors from this center.' };
            }
            await connection.query('DELETE FROM public.cluster_tutors WHERE cluster_id = $1', [clusterId]);
            for (const email of tutors) await connection.query('INSERT INTO public.cluster_tutors (cluster_id, tutor_email) VALUES ($1, $2)', [clusterId, email]);
        }
        if (role === ROLES.TUTOR && cleanUpdateVolumes !== undefined) {
            const volBeforeRes = await connection.query(
                `SELECT cv.volume_id, v.volume_name
                 FROM public.cluster_volumes cv
                 LEFT JOIN public.volumes v ON v.volume_id = cv.volume_id
                 WHERE cv.cluster_id = $1`,
                [clusterId]
            );
            beforeVolumes = volBeforeRes.rows || [];
        }
        if (cluster_name !== undefined || fetal_presentation !== undefined || planes !== undefined || measurements !== undefined || cleanUpdateVolumes !== undefined) {
            const normalizedPlanes = Array.isArray(planes) ? planes.filter(Boolean) : [];
            const normalizedMeasurements = Array.isArray(measurements) ? measurements.filter(Boolean) : [];
            if (planes !== undefined && !normalizedPlanes.length) {
                await connection.query('ROLLBACK');
                return { code: 400, message: 'planes cannot be empty.' };
            }
            await connection.query(`
                UPDATE public.clusters
                SET cluster_name = COALESCE($2, cluster_name),
                    fetal_presentation = COALESCE($3, fetal_presentation),
                    planes = COALESCE($4::jsonb, to_jsonb(planes)),
                    measurements = COALESCE($5::jsonb, to_jsonb(measurements)),
                    updated_by = $6,
                    updated_by_role = $7,
                    updated_at = NOW()
                WHERE cluster_id = $1;
            `, [
                clusterId,
                cluster_name?.trim() || null,
                fetal_presentation || null,
                planes === undefined ? null : JSON.stringify(normalizedPlanes),
                measurements === undefined ? null : JSON.stringify(normalizedMeasurements),
                requester?.user_mail || null,
                Number.isFinite(role) ? role : null
            ]);
        }
        if (cleanUpdateVolumes !== undefined) {
            await connection.query(`DELETE FROM public.cluster_volumes WHERE cluster_id = $1;`, [clusterId]);
            for (const volId of cleanUpdateVolumes) {
                if (typeof volId === 'string' && UUID_REGEX.test(volId)) {
                    await connection.query(`
                        INSERT INTO public.cluster_volumes (cluster_id, volume_id)
                        VALUES ($1, $2::uuid)
                        ON CONFLICT (cluster_id, volume_id) DO NOTHING;
                    `, [clusterId, volId]);
                }
            }
        }
        await connection.query('COMMIT');
    } catch (err) {
        await connection.query('ROLLBACK');
        throw err;
    } finally {
        connection.release();
    }
    if (role === ROLES.TUTOR) {
        const { descriptions, changes } = await buildClusterChangeDetails({
            existingRow,
            beforeVolumes,
            input: { cluster_name, fetal_presentation, planes, measurements },
            afterVolumes: cleanUpdateVolumes
        });
        const changeSummary = descriptions.length > 0
            ? ` Changed: ${descriptions.join('; ')}.`
            : '';
        await notifyAdminOfInstructorAction(requester, {
            centreId: existingRow?.owner_centre_id || requester.centre_id,
            eventType: 'cluster_updated',
            title: 'Cluster updated',
            message: `Instructor ${requester.user_mail} updated cluster "${clusterLabel}".${changeSummary}`,
            entityType: 'cluster',
            entityId: clusterId,
            metadata: { cluster_id: clusterId, cluster_name: clusterLabel, changes }
        });
    }
    return getClusterByIdModel(requester, clusterId);
};

const deleteClusterModel = async (requester, clusterId) => {
    const scope = clusterWriteScope(requester, 'c', 2);
    if (!scope) return { code: 403, message: 'Only Institution Admins can delete clusters.' };
    await ensureClusterTables();
    const result = await client.query(`DELETE FROM public.clusters c WHERE c.cluster_id = $1 AND ${scope.clause} RETURNING c.cluster_id;`, [clusterId, ...scope.params]);
    if (result.rows.length === 0) return { code: 404, message: 'Cluster not found.' };
    return { code: 200, message: 'Cluster deleted successfully.' };
};

module.exports = {
    getClustersModel,
    getClusterByIdModel,
    getClusterRecordingsModel,
    getClusterRecordingCountsModel,
    getClusterRecordingDownloadModel,
    createClusterModel,
    updateClusterModel,
    deleteClusterModel,
    getClusterTutorsModel,
    transformClusterVolumeModel
};

setTimeout(() => {
    ensureClusterTables().catch(console.error);
}, 200);



