const client = require('../utils/conn');
const { volumeReadScope } = require('../Auth/volumeAuthorization');

const getDashboardDatam = (requester) => {
    return new Promise((resolve, reject) => {
        const role = Number(requester.role);

        if (role === 99) {
            const superAdminMetrics = new Promise((res, rej) => {
                client.query(
                    `SELECT
                        (SELECT COUNT(*) FROM scan_centers) AS institutions,
                        (SELECT COUNT(*) FROM user_data WHERE user_role = '103') AS students,
                        (SELECT COUNT(*) FROM user_data WHERE user_role = '102') AS instructors,
                        (SELECT COUNT(*) FROM certification_data) AS courses,
                        (SELECT COUNT(DISTINCT la.user_id)
                         FROM login_activity la
                         JOIN user_data ud ON ud.user_email = la.user_id
                         WHERE la.logged_at >= NOW() - INTERVAL '24 hours') AS active_users`,
                    (err, result) => (err ? rej(err) : res(result.rows[0]))
                );
            });

            const activeUsersList = new Promise((res, rej) => {
                client.query(
                    `SELECT 
                        ud.user_email,
                        ud.user_name,
                        ud.user_role,
                        ud.user_profile_photo,
                        COALESCE(sc.center_name, ud.center_name) AS centre_name,
                        MAX(la.logged_at) AS last_login
                     FROM login_activity la
                     JOIN user_data ud ON ud.user_email = la.user_id
                     LEFT JOIN scan_centers sc ON sc.center_id::text = ud.centre_id::text
                     WHERE la.logged_at >= NOW() - INTERVAL '24 hours'
                     GROUP BY ud.user_email, ud.user_name, ud.user_role, ud.user_profile_photo, sc.center_name, ud.center_name
                     ORDER BY last_login DESC;`,
                    (err, result) => (err ? rej(err) : res(result.rows))
                );
            });

            const TopPerformingTraineesGlobal = new Promise((res, rej) => {
                client.query(
                    `WITH recent_completed AS (
                        SELECT user_id, COUNT(*) as completed_count
                        FROM progress_data
                        WHERE is_completed = TRUE
                        GROUP BY user_id
                        ORDER BY completed_count DESC
                        LIMIT 10
                    )
                    SELECT 
                        ud.user_name,
                        ud.user_email,
                        rc.completed_count
                    FROM recent_completed rc
                    JOIN user_data ud ON ud.user_email = rc.user_id
                    WHERE ud.user_role = '103'
                    ORDER BY rc.completed_count DESC
                    LIMIT 5;`,
                    (err, result) => (err ? rej(err) : res(result.rows))
                );
            });

            const PlatformRecentActivity = new Promise((res, rej) => {
                client.query(
                    `WITH recent_pd AS (
                        SELECT user_id, resourse_id, updated_at
                        FROM progress_data
                        ORDER BY updated_at DESC
                        LIMIT 10
                    )
                    SELECT 
                        ud.user_name,
                        rd.resource_name,
                        rpd.updated_at
                    FROM recent_pd rpd
                    JOIN user_data ud ON rpd.user_id = ud.user_email
                    JOIN resource_data rd ON rpd.resourse_id = rd.resource_id
                    ORDER BY rpd.updated_at DESC
                    LIMIT 5;`,
                    (err, result) => (err ? rej(err) : res(result.rows))
                );
            });

            const institutionActivity = new Promise((res, rej) => {
                client.query(
                    `SELECT 
                        sc.center_name AS institution,
                        COUNT(ud.user_email) AS students,
                        COALESCE(sc.status, 'Active') AS status
                     FROM scan_centers sc
                     LEFT JOIN user_data ud ON (ud.centre_id::text = sc.center_id::text AND ud.user_role = '103')
                     GROUP BY sc.center_name, sc.status
                     ORDER BY students DESC
                     LIMIT 5;`,
                    (err, result) => (err ? rej(err) : res(result.rows))
                );
            });

            const recentInstitutions = new Promise((res, rej) => {
                client.query(
                    `SELECT 
                        center_name AS name,
                        COALESCE(center_email, admin_user_email) AS email,
                        COALESCE(status, 'Active') AS status
                     FROM scan_centers
                     ORDER BY created_at DESC
                     LIMIT 5;`,
                    (err, result) => (err ? rej(err) : res(result.rows))
                );
            });

            const courseApprovals = new Promise((res, rej) => {
                client.query(
                    `SELECT 
                        cd.certificate_name AS course_name,
                        COALESCE(sc.center_name, 'Super Admin') AS institution,
                        CASE 
                            WHEN cd.publication_status = 'published' THEN 'Approved'
                            ELSE 'Pending'
                        END AS status
                     FROM certification_data cd
                     LEFT JOIN scan_centers sc ON sc.center_id::text = cd.owner_centre_id::text
                     ORDER BY cd.created_at DESC
                     LIMIT 10;`,
                    (err, result) => (err ? rej(err) : res(result.rows))
                );
            });

            const courseDistribution = new Promise((res, rej) => {
                client.query(
                    `SELECT 
                        CASE 
                            WHEN course_kind = 'institution' OR owner_scope = 'institution' THEN 'Institution'
                            WHEN course_kind = 'core' THEN 'Core'
                            WHEN course_kind = 'specialized' THEN 'Specialized'
                            ELSE 'General'
                        END AS category,
                        COUNT(*)::int AS count
                     FROM certification_data
                     GROUP BY category
                     ORDER BY count DESC;`,
                    (err, result) => (err ? rej(err) : res(result.rows))
                );
            });

            const platformGrowth = new Promise((res, rej) => {
                client.query(
                    `SELECT 
                        TO_CHAR(d.month, 'Mon') as month,
                        (SELECT COUNT(*)::int FROM user_data WHERE user_role = '103' AND created_at <= d.month + INTERVAL '1 month - 1 day') as students,
                        (SELECT COUNT(*)::int FROM certification_data WHERE created_at <= d.month + INTERVAL '1 month - 1 day') as courses
                     FROM generate_series(
                        DATE_TRUNC('month', NOW() - INTERVAL '5 months'),
                        DATE_TRUNC('month', NOW()),
                        INTERVAL '1 month'
                     ) d(month)
                     ORDER BY d.month;`,
                    (err, result) => (err ? rej(err) : res(result.rows))
                );
            });

            Promise.all([
                superAdminMetrics,
                activeUsersList,
                TopPerformingTraineesGlobal,
                PlatformRecentActivity,
                institutionActivity,
                recentInstitutions,
                courseApprovals,
                courseDistribution,
                platformGrowth
            ])
                .then(([
                    superAdminMetrics,
                    activeUsersList,
                    TopPerformingTraineesGlobal,
                    PlatformRecentActivity,
                    institutionActivity,
                    recentInstitutions,
                    courseApprovals,
                    courseDistribution,
                    platformGrowth
                ]) => {
                    const inst = Number(superAdminMetrics?.institutions || 0);
                    const stud = Number(superAdminMetrics?.students || 0);
                    const instr = Number(superAdminMetrics?.instructors || 0);
                    const crs = Number(superAdminMetrics?.courses || 0);
                    const act = Number(superAdminMetrics?.active_users || 0);

                    resolve({
                        superAdminMetrics: {
                            institutions: inst,
                            students: stud,
                            instructors: instr,
                            courses: crs,
                            active_users: act,
                            activeUsers: act
                        },
                        institutions: inst,
                        students: stud,
                        instructors: instr,
                        courses: crs,
                        activeUsers: act,
                        active_users: act,
                        activeUsersList,
                        TopPerformingTraineesGlobal,
                        PlatformRecentActivity,
                        institutionActivity,
                        recentInstitutions,
                        courseApprovals,
                        courseDistribution,
                        platformGrowth
                    });
                })
                .catch(reject);
            return;
        }

        // ─── Role 101: Full Dashboard ───────────────────────────────────
        if (role === 101) {
            if (!requester.centre_id) {
                return resolve({
                    status: 'Unauthorized',
                    code: 401,
                    message: 'Your account is not linked to a scan center.',
                });
            }

            const getTraineesIns = new Promise((res, rej) => {
                client.query(
                    `SELECT user_data.user_role, COUNT(*)
                     FROM user_data
                     WHERE user_role IN ('102', '103')
                     AND centre_id = $1
                     GROUP BY user_data.user_role;`,
                    [requester.centre_id],
                    (err, result) => (err ? rej(err) : res(result))
                );
            });

            const getBatchDas = new Promise((res, rej) => {
                client.query(
                    `SELECT COUNT(DISTINCT bd.batch_id)
                     FROM batch_data bd
                     WHERE bd.centre_id = $1`,
                    [requester.centre_id],
                    (err, result) => err ? rej(err) : res(result)
                );
            });

            const TLStats = new Promise((res, rej) => {
                client.query(
                    `SELECT tl.*
                     FROM targeted_learning tl
                     JOIN user_data ud ON ud.user_email = tl.created_by
                     WHERE ud.centre_id = $1`,
                    [requester.centre_id],
                    (err, result) => err ? rej(err) : res(result.rows)
                );
            });

            const CourseDataList = new Promise((res, rej) => {
                client.query('SELECT * FROM certification_data', (err, result) =>
                    err ? rej(err) : res(result.rows)
                );
            });

            const BatchPerUserList = new Promise((res, rej) => {
                client.query(
                    `SELECT bd.batch_id, bd.batch_name, COUNT(bpd.user_id) AS total_users
                     FROM batch_data bd
                     JOIN batch_people_data bpd ON bd.batch_id = ANY(bpd.batch_id)
                     JOIN user_data ud ON bpd.user_id = ud.user_email
                     WHERE ud.user_role = $1
                     AND ud.centre_id = $2
                     GROUP BY bd.batch_id, bd.batch_name
                     ORDER BY bd.batch_id;`,
                    ['103', requester.centre_id],
                    (err, result) => (err ? rej(err) : res(result.rows))
                );
            });

            // --- New EDA Additions for Admin ---
            const TotalResources = new Promise((res, rej) => {
                client.query('SELECT COUNT(*) FROM resource_data', (err, result) =>
                    err ? rej(err) : res(result.rows[0])
                );
            });

            const TopPerformingTraineesGlobal = new Promise((res, rej) => {
                client.query(
                    `SELECT 
                        ud.user_name,
                        ud.user_email,
                        COUNT(pd.resourse_id) as completed_count
                     FROM user_data ud
                     JOIN progress_data pd ON ud.user_email = pd.user_id
                     WHERE ud.user_role = '103' 
                     AND ud.centre_id = $1
                     AND pd.is_completed = TRUE
                     GROUP BY ud.user_name, ud.user_email
                     ORDER BY completed_count DESC
                     LIMIT 5;`,
                    [requester.centre_id],
                    (err, result) => (err ? rej(err) : res(result.rows))
                );
            });

            const PlatformRecentActivity = new Promise((res, rej) => {
                client.query(
                    `SELECT 
                        ud.user_name,
                        rd.resource_name,
                        pd.updated_at
                     FROM progress_data pd
                     JOIN user_data ud ON pd.user_id = ud.user_email
                     JOIN resource_data rd ON pd.resourse_id = rd.resource_id
                     WHERE ud.centre_id = $1
                     ORDER BY pd.updated_at DESC
                     LIMIT 5;`,
                    [requester.centre_id],
                    (err, result) => (err ? rej(err) : res(result.rows))
                );
            });

            const TopInstructorsByTrainees = new Promise((res, rej) => {
                client.query(
                    `SELECT 
                        ud.user_name,
                        ud.user_email,
                        COUNT(DISTINCT bpd2.user_id) as total_trainees
                     FROM user_data ud
                     JOIN batch_people_data bpd1 ON ud.user_email = bpd1.user_id
                     JOIN batch_people_data bpd2 ON bpd1.batch_id && bpd2.batch_id
                     JOIN user_data ud2 ON bpd2.user_id = ud2.user_email
                     WHERE ud.user_role = '102' AND ud2.user_role = '103'
                     AND ud.centre_id = $1
                     AND ud2.centre_id = $1
                     GROUP BY ud.user_name, ud.user_email
                     ORDER BY total_trainees DESC
                     LIMIT 5;`,
                    [requester.centre_id],
                    (err, result) => (err ? rej(err) : res(result.rows))
                );
            });

            const InstructorVolumeActivity = new Promise((res, rej) => {
                client.query(
                    `SELECT 
                        ud.user_name,
                        COUNT(vcl.volume_id) AS total_volumes
                     FROM user_data ud
                     JOIN volume_conv_logs vcl ON ud.user_email = vcl.converted_by
                     WHERE ud.user_role = '102' AND vcl.conversion_completion = TRUE
                     AND ud.centre_id = $1
                     GROUP BY ud.user_name
                     ORDER BY total_volumes DESC
                     LIMIT 5;`,
                    [requester.centre_id],
                    (err, result) => (err ? rej(err) : res(result.rows))
                );
            });

            Promise.all([
                getTraineesIns,
                getBatchDas,
                TLStats,
                CourseDataList,
                BatchPerUserList,
                TotalResources,
                TopPerformingTraineesGlobal,
                PlatformRecentActivity,
                TopInstructorsByTrainees,
                InstructorVolumeActivity
            ])
                .then(([
                    getTraineesIns,
                    getBatchDas,
                    TLStats,
                    CourseDataList,
                    BatchPerUserList,
                    TotalResources,
                    TopPerformingTraineesGlobal,
                    PlatformRecentActivity,
                    TopInstructorsByTrainees,
                    InstructorVolumeActivity
                ]) => {
                    resolve({
                        getTraineesIns,
                        getBatchDas,
                        TLStats,
                        CourseDataList,
                        BatchPerUserList,
                        TotalResources,
                        TopPerformingTraineesGlobal,
                        PlatformRecentActivity,
                        TopInstructorsByTrainees,
                        InstructorVolumeActivity
                    });
                })
                .catch(reject);
        }

        // ─── Role 102: Instructor Dashboard ────────────────────────────
        else if (role === 102) {
            const volumeScope = volumeReadScope(requester, 'v', 1) || {
                clause: `LOWER(TRIM(COALESCE(vcl.converted_by, ''))) = LOWER(TRIM($1))`,
                params: [requester.user_mail]
            };

            const getSchemaColumns = new Promise((res) => {
                client.query(
                    `SELECT table_name, column_name
                     FROM information_schema.columns
                     WHERE table_schema = 'public'
                       AND table_name = ANY($1::text[]);`,
                    [[
                        'progress_data',
                        'activity_submissions',
                        'sessions',
                        'practice_results',
                        'ii_test_attempts_logs',
                        'test_attempts_logs',
                        'activity_logs',
                        'targeted_learning',
                        'course_mapping'
                    ]],
                    (err, result) => {
                        if (err || !result?.rows) return res({});
                        const map = {};
                        for (const row of result.rows) {
                            if (!map[row.table_name]) map[row.table_name] = new Set();
                            map[row.table_name].add(row.column_name);
                        }
                        res(map);
                    }
                );
            });

            // Total converted volumes visible to this instructor
            const getTotalVolumes = new Promise((res, rej) => {
                client.query(
                    `SELECT COUNT(DISTINCT vcl.volume_id)::int AS total_volumes
                     FROM volume_conv_logs vcl
                     JOIN volumes v ON vcl.volume_id = v.volume_id
                     WHERE vcl.conversion_completion = TRUE
                       AND v.ownership_review_required = false
                       AND ${volumeScope.clause};`,
                    volumeScope.params,
                    (err, result) => (err ? rej(err) : res(result.rows[0] || { total_volumes: 0 }))
                );
            });

            // Volume sizes - individual output sizes for donut chart
            const getVolumeSizes = new Promise((res, rej) => {
                client.query(
                    `SELECT DISTINCT ON (vcl.volume_id)
                         vcl.volume_id,
                         v.volume_name,
                         COALESCE(
                             NULLIF(vcl.output_size_mb, 0),
                             CASE
                                 WHEN vcl.output_size_kb IS NOT NULL AND vcl.output_size_kb > 0
                                     THEN ROUND((vcl.output_size_kb / 1024.0)::numeric, 2)
                             END,
                             CASE
                                 WHEN vcl.output_size IS NOT NULL
                                      AND vcl.output_size::text ~ '^[0-9]+(\\.[0-9]+)?$'
                                      AND vcl.output_size::numeric > 0
                                     THEN ROUND((vcl.output_size::numeric / 1048576.0), 2)
                             END,
                             0
                         ) AS size_mb,
                         vcl.output_size_kb AS size_kb
                     FROM volume_conv_logs vcl
                     JOIN volumes v ON vcl.volume_id = v.volume_id
                     WHERE vcl.conversion_completion = TRUE
                       AND v.ownership_review_required = false
                       AND ${volumeScope.clause}
                     ORDER BY vcl.volume_id, vcl.completed_at DESC NULLS LAST;`,
                    volumeScope.params,
                    (err, result) => {
                        if (err) return rej(err);
                        const sorted = (result.rows || [])
                            .sort((a, b) => (parseFloat(b.size_mb) || 0) - (parseFloat(a.size_mb) || 0))
                            .slice(0, 8);
                        res(sorted);
                    }
                );
            });

            // Get all batch IDs associated with this instructor once
            const batchCentreFilter = requester.centre_id ? 'AND bd.centre_id = $2' : '';
            const batchIdParams = requester.centre_id ? [requester.user_mail, requester.centre_id] : [requester.user_mail];
            const getInstructorBatchIds = new Promise((res, rej) => {
                client.query(
                    `SELECT DISTINCT bd.batch_id AS b_id
                     FROM batch_people_data bpd
                     CROSS JOIN LATERAL unnest(bpd.batch_id) AS assigned(b_id)
                     JOIN batch_data bd ON bd.batch_id = assigned.b_id
                     WHERE LOWER(TRIM(bpd.user_id)) = LOWER(TRIM($1))
                       ${batchCentreFilter};`,
                    batchIdParams,
                    (err, result) => {
                        if (err) return rej(err);
                        const ids = result.rows
                            .map(r => r.b_id)
                            .filter(id => id !== null && id !== undefined);
                        res(ids);
                    }
                );
            });

            Promise.all([getInstructorBatchIds, getTotalVolumes, getVolumeSizes, getSchemaColumns])
                .then(([batchIds, totalVolumeRow, volumeSizes, colsByTable]) => {
                    if (!batchIds || batchIds.length === 0) {
                        return resolve({
                            totalTrainees: 0,
                            totalBatches: 0,
                            totalVolumes: totalVolumeRow?.total_volumes || 0,
                            volumeSizes: volumeSizes || [],
                            batchProgress: [],
                            topTrainees: [],
                            recentActivity: []
                        });
                    }

                    const hasCol = (table, col) => Boolean(colsByTable?.[table]?.has(col));
                    const hasTable = (table) => Boolean(colsByTable?.[table]?.size);
                    const pickTsCol = (table, candidates) => candidates.find((c) => hasCol(table, c)) || null;
                    const traineeMatchSql = (alias, col) =>
                        `(LOWER(TRIM(${alias}.${col}::text)) = bt.trainee_email OR (bt.people_id IS NOT NULL AND TRIM(${alias}.${col}::text) = bt.people_id))`;

                    const buildCompletedItemsCte = () => {
                        const parts = [
                            `SELECT LOWER(TRIM(user_id::text)) AS actor_key, resourse_id::text AS resource_id
                             FROM progress_data
                             WHERE is_completed = TRUE AND resourse_id IS NOT NULL`,
                            `SELECT LOWER(TRIM(user_id::text)) AS actor_key, resource_id::text AS resource_id
                             FROM activity_submissions
                             WHERE resource_id IS NOT NULL`
                        ];
                        if (hasTable('sessions') && hasCol('sessions', 'user_id') && hasCol('sessions', 'resource_id')) {
                            parts.push(
                                `SELECT LOWER(TRIM(user_id::text)) AS actor_key, resource_id::text AS resource_id
                                 FROM sessions
                                 WHERE resource_id IS NOT NULL`
                            );
                        }
                        if (hasTable('practice_results') && hasCol('practice_results', 'user_id') && hasCol('practice_results', 'resource_id')) {
                            parts.push(
                                `SELECT LOWER(TRIM(user_id::text)) AS actor_key, resource_id::text AS resource_id
                                 FROM practice_results
                                 WHERE resource_id IS NOT NULL`
                            );
                        }
                        if (hasTable('ii_test_attempts_logs') && hasCol('ii_test_attempts_logs', 'user_id') && hasCol('ii_test_attempts_logs', 'resource_id')) {
                            const completedFilter = hasCol('ii_test_attempts_logs', 'is_completed')
                                ? 'AND COALESCE(is_completed, TRUE) = TRUE'
                                : '';
                            parts.push(
                                `SELECT LOWER(TRIM(user_id::text)) AS actor_key, resource_id::text AS resource_id
                                 FROM ii_test_attempts_logs
                                 WHERE resource_id IS NOT NULL ${completedFilter}`
                            );
                        }
                        if (hasTable('test_attempts_logs') && hasCol('test_attempts_logs', 'user_id') && hasCol('test_attempts_logs', 'r_id')) {
                            parts.push(
                                `SELECT LOWER(TRIM(user_id::text)) AS actor_key, r_id::text AS resource_id
                                 FROM test_attempts_logs
                                 WHERE r_id IS NOT NULL`
                            );
                        }
                        if (hasTable('activity_logs') && hasCol('activity_logs', 'user_id')) {
                            parts.push(
                                `SELECT
                                    LOWER(TRIM(al.user_id::text)) AS actor_key,
                                    COALESCE(
                                        NULLIF(TRIM(al.target_id::text), ''),
                                        NULLIF(TRIM(al.metadata->>'resource_id'), ''),
                                        NULLIF(TRIM(al.metadata->>'r_id'), ''),
                                        NULLIF(TRIM(al.metadata->>'name'), '')
                                    ) AS resource_id
                                 FROM activity_logs al
                                 WHERE al.status = 'SUCCESS'
                                   AND UPPER(COALESCE(al.action, '')) ~ '(COMPLETE|SUBMIT|END_VR|PRACTICE|MINDSPARK|VR_SESSION|VR_DATA)'`
                            );
                        }
                        return parts.join('\n                                UNION\n                                ');
                    };

                    const buildLearningLogsCte = () => {
                        const parts = [
                            `SELECT LOWER(TRIM(user_id::text)) AS actor_key, resourse_id::text AS activity_key
                             FROM progress_data
                             WHERE resourse_id IS NOT NULL`
                        ];
                        if (hasTable('activity_logs') && hasCol('activity_logs', 'user_id')) {
                            parts.push(
                                `SELECT
                                    LOWER(TRIM(al.user_id::text)) AS actor_key,
                                    COALESCE(
                                        NULLIF(TRIM(al.target_id::text), ''),
                                        NULLIF(TRIM(al.metadata->>'resource_id'), ''),
                                        NULLIF(TRIM(al.metadata->>'name'), ''),
                                        NULLIF(TRIM(al.metadata->>'endpoint'), ''),
                                        CONCAT(COALESCE(al.module, ''), ':', COALESCE(al.action, ''), ':', al.id::text)
                                    ) AS activity_key
                                 FROM activity_logs al
                                 WHERE al.status = 'SUCCESS'
                                   AND UPPER(COALESCE(al.action, '')) !~ '^(GET_|POST_V1|REFRESH|USER_LOGIN|VR_LOGIN|VR_LOGOUT)'`
                            );
                        }
                        return parts.join('\n                                UNION\n                                ');
                    };

                    const buildActivityEventsCte = () => {
                        const events = [
                            `SELECT
                                LOWER(TRIM(pd.user_id::text)) AS actor_key,
                                pd.resourse_id::text AS resource_id,
                                NULL::text AS fallback_label,
                                pd.updated_at AS updated_at,
                                COALESCE(pd.is_completed, FALSE) AS is_completed
                             FROM progress_data pd`,
                            `SELECT
                                LOWER(TRIM(ass.user_id::text)) AS actor_key,
                                ass.resource_id::text AS resource_id,
                                NULL::text AS fallback_label,
                                ass.submitted_at AS updated_at,
                                TRUE AS is_completed
                             FROM activity_submissions ass`
                        ];
                        if (hasTable('sessions') && hasCol('sessions', 'user_id') && hasCol('sessions', 'resource_id')) {
                            const ts = pickTsCol('sessions', ['updated_at', 'created_at', 'submitted_at']);
                            events.push(
                                `SELECT
                                    LOWER(TRIM(s.user_id::text)) AS actor_key,
                                    s.resource_id::text AS resource_id,
                                    NULL::text AS fallback_label,
                                    ${ts ? `s.${ts}` : 'NULL::timestamptz'} AS updated_at,
                                    TRUE AS is_completed
                                 FROM sessions s
                                 WHERE s.resource_id IS NOT NULL`
                            );
                        }
                        if (hasTable('practice_results') && hasCol('practice_results', 'user_id') && hasCol('practice_results', 'resource_id')) {
                            const ts = pickTsCol('practice_results', ['updated_at', 'created_at']);
                            events.push(
                                `SELECT
                                    LOWER(TRIM(pr.user_id::text)) AS actor_key,
                                    pr.resource_id::text AS resource_id,
                                    NULL::text AS fallback_label,
                                    ${ts ? `pr.${ts}` : 'NULL::timestamptz'} AS updated_at,
                                    TRUE AS is_completed
                                 FROM practice_results pr
                                 WHERE pr.resource_id IS NOT NULL`
                            );
                        }
                        if (hasTable('ii_test_attempts_logs') && hasCol('ii_test_attempts_logs', 'user_id') && hasCol('ii_test_attempts_logs', 'resource_id')) {
                            const ts = pickTsCol('ii_test_attempts_logs', ['completed_time', 'started_time', 'created_at', 'updated_at']);
                            const completedExpr = hasCol('ii_test_attempts_logs', 'is_completed')
                                ? 'COALESCE(ii.is_completed, FALSE)'
                                : 'TRUE';
                            events.push(
                                `SELECT
                                    LOWER(TRIM(ii.user_id::text)) AS actor_key,
                                    ii.resource_id::text AS resource_id,
                                    NULL::text AS fallback_label,
                                    ${ts ? `ii.${ts}` : 'NULL::timestamptz'} AS updated_at,
                                    ${completedExpr} AS is_completed
                                 FROM ii_test_attempts_logs ii
                                 WHERE ii.resource_id IS NOT NULL`
                            );
                        }
                        if (hasTable('test_attempts_logs') && hasCol('test_attempts_logs', 'user_id') && hasCol('test_attempts_logs', 'r_id')) {
                            const ts = pickTsCol('test_attempts_logs', ['created_at', 'attempted_at', 'updated_at']);
                            events.push(
                                `SELECT
                                    LOWER(TRIM(tl.user_id::text)) AS actor_key,
                                    tl.r_id::text AS resource_id,
                                    NULL::text AS fallback_label,
                                    ${ts ? `tl.${ts}` : 'NULL::timestamptz'} AS updated_at,
                                    TRUE AS is_completed
                                 FROM test_attempts_logs tl
                                 WHERE tl.r_id IS NOT NULL`
                            );
                        }
                        if (hasTable('activity_logs') && hasCol('activity_logs', 'user_id') && hasCol('activity_logs', 'created_at')) {
                            events.push(
                                `SELECT
                                    LOWER(TRIM(al.user_id::text)) AS actor_key,
                                    NULLIF(TRIM(al.target_id::text), '') AS resource_id,
                                    COALESCE(
                                        NULLIF(al.metadata->>'name', ''),
                                        NULLIF(al.metadata->>'title', ''),
                                        NULLIF(al.metadata->>'resource_name', ''),
                                        NULLIF(al.metadata->>'module_name', ''),
                                        NULLIF(CONCAT_WS(' - ', NULLIF(al.module, ''), NULLIF(al.action, '')), '')
                                    ) AS fallback_label,
                                    al.created_at AS updated_at,
                                    CASE
                                        WHEN UPPER(COALESCE(al.action, '')) ~ '(COMPLETE|SUBMIT|END_VR|PRACTICE)' THEN TRUE
                                        ELSE FALSE
                                    END AS is_completed
                                 FROM activity_logs al
                                 WHERE al.user_id IS NOT NULL
                                   AND UPPER(COALESCE(al.action, '')) !~ '^(GET_|POST_V1)'`
                            );
                        }
                        return events.join('\n                                UNION ALL\n                                ');
                    };

                    // 1. Total trainees assigned to this instructor's batches
                    const getTotalTrainees = new Promise((res, rej) => {
                        client.query(
                            `SELECT COUNT(DISTINCT LOWER(TRIM(ud.user_email)))::int AS total_trainees
                             FROM batch_people_data bpd
                             JOIN user_data ud ON LOWER(TRIM(bpd.user_id)) = LOWER(TRIM(ud.user_email))
                             WHERE ud.user_role = '103'
                             AND bpd.batch_id && $1::varchar[];`,
                            [batchIds],
                            (err, result) => (err ? rej(err) : res(result.rows[0]))
                        );
                    });

                    // 2. Total batches associated with this instructor
                    const totalBatches = batchIds.length;

                    // 3. Batch-wise progress
                    const completedItemsSql = buildCompletedItemsCte();
                    const learningLogsSql = buildLearningLogsCte();
                    const getBatchProgress = new Promise((res, rej) => {
                        client.query(
                            `WITH batch_trainees AS (
                                SELECT DISTINCT
                                    assigned.b_id,
                                    LOWER(TRIM(ud.user_email)) AS trainee_email,
                                    NULLIF(TRIM(ud.people_id::text), '') AS people_id
                                FROM batch_people_data bpd
                                CROSS JOIN LATERAL unnest(bpd.batch_id) AS assigned(b_id)
                                JOIN user_data ud ON LOWER(TRIM(bpd.user_id)) = LOWER(TRIM(ud.user_email))
                                WHERE ud.user_role = '103'
                                  AND assigned.b_id = ANY($1::varchar[])
                            ),
                            batch_trainee_counts AS (
                                SELECT
                                    b_id,
                                    COUNT(DISTINCT trainee_email) AS trainee_count
                                FROM batch_trainees
                                GROUP BY b_id
                            ),
                            batch_certs AS (
                                SELECT DISTINCT
                                    bd.batch_id,
                                    CASE
                                        WHEN cert.val ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
                                            THEN cert.val::uuid
                                    END AS certificate_id
                                FROM batch_data bd
                                CROSS JOIN LATERAL jsonb_array_elements_text(COALESCE(bd.certification_data, '[]'::jsonb)) AS cert(val)
                                WHERE bd.batch_id = ANY($1::varchar[])
                            ),
                            batch_resources_primary AS (
                                SELECT DISTINCT
                                    bc.batch_id,
                                    rd.resource_id
                                FROM batch_certs bc
                                JOIN learning_module lm ON lm.certificate_id = bc.certificate_id
                                JOIN resource_data rd ON rd.learning_module_id = lm.learning_module_id
                                WHERE bc.certificate_id IS NOT NULL
                                  AND COALESCE((to_jsonb(rd)->>'is_hidden')::boolean, false) IS NOT TRUE
                                UNION
                                SELECT DISTINCT
                                    bc.batch_id,
                                    rd.resource_id
                                FROM batch_certs bc
                                JOIN chapter_data cd ON cd.course_id = bc.certificate_id
                                JOIN module_data md ON md.chapter_id = cd.chapter_id
                                JOIN resource_data rd ON rd.learning_module_id = md.module_id
                                WHERE bc.certificate_id IS NOT NULL
                                  AND COALESCE((to_jsonb(rd)->>'is_hidden')::boolean, false) IS NOT TRUE
                            ),
                            all_curriculum_resources AS (
                                SELECT DISTINCT rd.resource_id
                                FROM learning_module lm
                                JOIN resource_data rd ON rd.learning_module_id = lm.learning_module_id
                                WHERE COALESCE((to_jsonb(rd)->>'is_hidden')::boolean, false) IS NOT TRUE
                            ),
                            total_resources_primary AS (
                                SELECT
                                    batch_id,
                                    COUNT(DISTINCT resource_id) AS total_res
                                FROM batch_resources_primary
                                GROUP BY batch_id
                            ),
                            completed_items AS (
                                ${completedItemsSql}
                            ),
                            learning_logs AS (
                                ${learningLogsSql}
                            ),
                            completed_resources_scoped AS (
                                SELECT
                                    bt.b_id,
                                    COUNT(DISTINCT (bt.trainee_email, br.resource_id)) AS completed_res
                                FROM batch_trainees bt
                                JOIN batch_resources_primary br ON br.batch_id = bt.b_id
                                JOIN completed_items ci
                                  ON ${traineeMatchSql('ci', 'actor_key')}
                                 AND ci.resource_id = br.resource_id::text
                                GROUP BY bt.b_id
                            ),
                            completed_resources_any AS (
                                SELECT
                                    bt.b_id,
                                    COUNT(DISTINCT (bt.trainee_email, rd.resource_id)) AS completed_res
                                FROM batch_trainees bt
                                JOIN completed_items ci ON ${traineeMatchSql('ci', 'actor_key')}
                                JOIN resource_data rd ON rd.resource_id::text = ci.resource_id
                                WHERE COALESCE((to_jsonb(rd)->>'is_hidden')::boolean, false) IS NOT TRUE
                                GROUP BY bt.b_id
                            ),
                            batch_activity_items AS (
                                SELECT
                                    bt.b_id,
                                    COUNT(DISTINCT (bt.trainee_email, ll.activity_key)) AS activity_cnt
                                FROM batch_trainees bt
                                JOIN learning_logs ll ON ${traineeMatchSql('ll', 'actor_key')}
                                GROUP BY bt.b_id
                            )
                            SELECT
                                bd.batch_name,
                                CASE
                                    WHEN COALESCE(tr.total_res, 0) > 0 THEN tr.total_res
                                    ELSE (SELECT COUNT(*)::int FROM all_curriculum_resources)
                                END::int AS total_resources,
                                CASE
                                    WHEN COALESCE(crs.completed_res, 0) > 0 THEN crs.completed_res
                                    WHEN COALESCE(cra.completed_res, 0) > 0 THEN cra.completed_res
                                    ELSE COALESCE(bai.activity_cnt, 0)
                                END::int AS completed_resources,
                                CASE
                                    WHEN COALESCE(btc.trainee_count, 0) = 0 THEN 0
                                    WHEN COALESCE(tr.total_res, 0) > 0 AND COALESCE(crs.completed_res, 0) > 0 THEN LEAST(
                                        100,
                                        ROUND((crs.completed_res::numeric / (tr.total_res * btc.trainee_count)::numeric) * 100, 2)
                                    )
                                    WHEN COALESCE(cra.completed_res, 0) > 0
                                      AND GREATEST(COALESCE(tr.total_res, 0), (SELECT COUNT(*) FROM all_curriculum_resources)) > 0 THEN LEAST(
                                        100,
                                        ROUND((cra.completed_res::numeric / (COALESCE(NULLIF(tr.total_res, 0), (SELECT COUNT(*) FROM all_curriculum_resources)) * btc.trainee_count)::numeric) * 100, 2)
                                    )
                                    WHEN COALESCE(bai.activity_cnt, 0) > 0 THEN LEAST(
                                        100,
                                        GREATEST(
                                            1,
                                            ROUND((bai.activity_cnt::numeric / (GREATEST(COALESCE(NULLIF(tr.total_res, 0), (SELECT COUNT(*) FROM all_curriculum_resources), 10), 1) * btc.trainee_count)::numeric) * 100, 2)
                                        )
                                    )
                                    ELSE 0
                                END AS progress_percentage
                            FROM batch_data bd
                            LEFT JOIN batch_trainee_counts btc ON bd.batch_id = btc.b_id
                            LEFT JOIN total_resources_primary tr ON bd.batch_id = tr.batch_id
                            LEFT JOIN completed_resources_scoped crs ON bd.batch_id = crs.b_id
                            LEFT JOIN completed_resources_any cra ON bd.batch_id = cra.b_id
                            LEFT JOIN batch_activity_items bai ON bd.batch_id = bai.b_id
                            WHERE bd.batch_id = ANY($1::varchar[])
                            ORDER BY bd.batch_name ASC;`,
                            [batchIds],
                            (err, result) => (err ? rej(err) : res(result.rows))
                        );
                    });

                    // 4. Top performing trainees
                    const getTopTrainees = new Promise((res, rej) => {
                        client.query(
                            `WITH batch_trainees AS (
                                SELECT DISTINCT
                                    LOWER(TRIM(ud.user_email)) AS trainee_email,
                                    NULLIF(TRIM(ud.people_id::text), '') AS people_id,
                                    ud.user_name,
                                    ud.user_email
                                FROM user_data ud
                                JOIN batch_people_data bpd ON LOWER(TRIM(ud.user_email)) = LOWER(TRIM(bpd.user_id))
                                WHERE ud.user_role = '103'
                                  AND bpd.batch_id && $1::varchar[]
                            ),
                            completed_items AS (
                                ${completedItemsSql}
                            ),
                            learning_logs AS (
                                ${learningLogsSql}
                            ),
                            resource_counts AS (
                                SELECT
                                    bt.trainee_email,
                                    COUNT(DISTINCT ci.resource_id)::int AS completed_count
                                FROM batch_trainees bt
                                JOIN completed_items ci ON ${traineeMatchSql('ci', 'actor_key')}
                                JOIN resource_data rd ON rd.resource_id::text = ci.resource_id
                                WHERE COALESCE((to_jsonb(rd)->>'is_hidden')::boolean, false) IS NOT TRUE
                                GROUP BY bt.trainee_email
                            ),
                            activity_counts AS (
                                SELECT
                                    bt.trainee_email,
                                    COUNT(DISTINCT ll.activity_key)::int AS activity_count
                                FROM batch_trainees bt
                                JOIN learning_logs ll ON ${traineeMatchSql('ll', 'actor_key')}
                                GROUP BY bt.trainee_email
                            )
                            SELECT
                                bt.user_name,
                                bt.user_email,
                                COALESCE(NULLIF(rc.completed_count, 0), ac.activity_count, 0)::int AS completed_count
                            FROM batch_trainees bt
                            LEFT JOIN resource_counts rc ON rc.trainee_email = bt.trainee_email
                            LEFT JOIN activity_counts ac ON ac.trainee_email = bt.trainee_email
                            WHERE COALESCE(rc.completed_count, 0) > 0
                               OR COALESCE(ac.activity_count, 0) > 0
                            GROUP BY bt.user_name, bt.user_email, rc.completed_count, ac.activity_count
                            ORDER BY completed_count DESC, bt.user_name ASC
                            LIMIT 5;`,
                            [batchIds],
                            (err, result) => (err ? rej(err) : res(result.rows))
                        );
                    });

                    // 5. Recent activity
                    const activityEventsSql = buildActivityEventsCte();
                    const getRecentActivity = new Promise((res, rej) => {
                        client.query(
                            `WITH batch_trainees AS (
                                SELECT DISTINCT
                                    LOWER(TRIM(ud.user_email)) AS trainee_email,
                                    NULLIF(TRIM(ud.people_id::text), '') AS people_id,
                                    ud.user_name
                                FROM user_data ud
                                JOIN batch_people_data bpd ON LOWER(TRIM(ud.user_email)) = LOWER(TRIM(bpd.user_id))
                                WHERE ud.user_role = '103'
                                  AND bpd.batch_id && $1::varchar[]
                            ),
                            activity_events AS (
                                ${activityEventsSql}
                            )
                            SELECT
                                bt.user_name,
                                COALESCE(rd.resource_name, ae.fallback_label, 'Training Activity') AS resource_name,
                                MAX(ae.updated_at) AS updated_at,
                                BOOL_OR(COALESCE(ae.is_completed, TRUE)) AS is_completed
                            FROM activity_events ae
                            JOIN batch_trainees bt ON ${traineeMatchSql('ae', 'actor_key')}
                            LEFT JOIN resource_data rd ON ae.resource_id = rd.resource_id::text
                            WHERE rd.resource_name IS NOT NULL OR ae.fallback_label IS NOT NULL
                            GROUP BY bt.trainee_email, bt.user_name, COALESCE(rd.resource_name, ae.fallback_label, 'Training Activity')
                            ORDER BY MAX(ae.updated_at) DESC NULLS LAST
                            LIMIT 5;`,
                            [batchIds],
                            (err, result) => (err ? rej(err) : res(result.rows))
                        );
                    });

                    Promise.all([getTotalTrainees, getBatchProgress, getTopTrainees, getRecentActivity])
                        .then(([totalTraineeRow, batchProgress, topTrainees, recentActivity]) => {
                            resolve({
                                totalTrainees: totalTraineeRow?.total_trainees || 0,
                                totalBatches,
                                totalVolumes: totalVolumeRow?.total_volumes || 0,
                                volumeSizes: volumeSizes || [],
                                batchProgress: batchProgress || [],
                                topTrainees: topTrainees || [],
                                recentActivity: recentActivity || []
                            });
                        })
                        .catch(reject);
                })
                .catch(reject);
        }

        // ─── Unauthorized ───────────────────────────────────────────────
        else {
            return resolve({
                status: 'Unauthorized',
                code: 401,
                message: 'You do not have permission to access this profile.',
            });
        }
    });
};

module.exports = { getDashboardDatam };
