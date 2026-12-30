const test = require('node:test');
const assert = require('node:assert/strict');

const queries = [];
const mockClient = {
    query: async (sql, params = []) => {
        queries.push({ sql, params });
        if (/GROUP BY c\.cluster_id/.test(sql)) {
            return { rows: [{ cluster_id: 'cluster-a', volumes: [] }] };
        }
        if (/FROM public\.vol_recordings vr/.test(sql)) {
            return { rows: [{ recording_id: 'rec-1', cluster_id: 'cluster-a' }] };
        }
        return { rows: [] };
    }
};

const connectionPath = require.resolve('../utils/conn');
require.cache[connectionPath] = {
    id: connectionPath,
    filename: connectionPath,
    loaded: true,
    exports: mockClient
};

const {
    getClustersModel,
    getClusterByIdModel,
    getClusterRecordingsModel,
    getClusterRecordingCountsModel,
    createClusterModel,
    updateClusterModel,
    transformClusterVolumeModel
} = require('../model/clusterModel');

for (const scenario of ['success', 'missing', 'write failure']) {
    test(`cluster update uses one connection and releases it on ${scenario}`, async () => {
        queries.length = 0;
        const calls = [];
        let releases = 0;
        const failure = new Error('volume insert failed');
        mockClient.connect = async () => ({
            query: async (sql, params) => {
                calls.push({ sql, params });
                if (/SELECT cluster_id/.test(sql)) return { rows: scenario === 'missing' ? [] : [{ cluster_id: 'cluster-a' }] };
                if (/INSERT INTO public.cluster_volumes/.test(sql) && scenario === 'write failure') throw failure;
                return { rows: [] };
            },
            release: () => { releases++; }
        });
        const update = updateClusterModel({ role: 101, centre_id: 'institution-a' }, 'cluster-a', {
            cluster_name: 'Edited', volume_ids: ['11111111-1111-1111-1111-111111111111']
        });
        if (scenario === 'write failure') await assert.rejects(update, error => error === failure);
        else assert.equal((await update).code, scenario === 'missing' ? 404 : 200);
        assert.equal(calls[0].sql, 'BEGIN');
        assert.match(calls[1].sql, /FOR UPDATE/);
        assert.deepEqual(calls[1].params, ['cluster-a', 'institution-a']);
        assert.equal(calls.at(-1).sql, scenario === 'success' ? 'COMMIT' : 'ROLLBACK');
        assert.equal(releases, 1);
        assert.ok(!queries.some(({ sql }) => /^(BEGIN|COMMIT|ROLLBACK)$/.test(sql) || /UPDATE public.clusters\s+SET|DELETE FROM public.cluster_volumes|INSERT INTO public.cluster_volumes/.test(sql)));
        if (scenario === 'missing') assert.equal(calls.length, 3);
    });
}

test('create rejects caller supplied IDs without querying or modifying another institution', async () => {
    queries.length = 0;
    const result = await createClusterModel({ role: 101, centre_id: 'institution-a' }, {
        cluster_id: 'institution-b-cluster', cluster_name: 'Overwrite attempt'
    });
    assert.equal(result.code, 400);
    assert.equal(queries.length, 0);
});

test('create rejects generated ID conflicts and never attaches volumes to an existing cluster', async () => {
    const calls = [];
    let released = false;
    mockClient.connect = async () => ({
        query: async (sql) => { calls.push(sql); return { rows: [] }; },
        release: () => { released = true; }
    });
    const result = await createClusterModel({ role: 101, centre_id: 'institution-a' }, {
        cluster_name: 'New cluster', planes: ['Transthalamic plane'], measurements: ['BPD'], volume_ids: ['11111111-1111-1111-1111-111111111111']
    });
    assert.equal(result.code, 409);
    assert.ok(calls.some(sql => /ON CONFLICT \(cluster_id\) DO NOTHING/.test(sql)));
    assert.ok(!calls.some(sql => /DO UPDATE|INSERT INTO public\.cluster_volumes/.test(sql)));
    assert.equal(calls.at(-1), 'ROLLBACK');
    assert.ok(released);
});

test('create generates its own ID and commits on one dedicated connection', async () => {
    const calls = [];
    let released = false;
    mockClient.connect = async () => ({
        query: async (sql, params) => {
            calls.push({ sql, params });
            return { rows: /RETURNING cluster_id/.test(sql) ? [{ cluster_id: params[0] }] : [] };
        },
        release: () => { released = true; }
    });
    const result = await createClusterModel({ role: 101, centre_id: 'institution-a' }, { cluster_name: 'New cluster', planes: ['Transthalamic plane'], measurements: ['BPD'] });
    assert.equal(result.code, 200);
    const insert = calls.find(({ sql }) => /INSERT INTO public.clusters/.test(sql));
    assert.match(insert.params[0], /^CLU-[0-9A-F-]{36}$/);
    assert.equal(insert.params[6], 'institution-a');
    assert.equal(insert.params[3], '["Transthalamic plane"]');
    assert.equal(insert.params[4], '["BPD"]');
    assert.equal(calls.at(-1).sql, 'COMMIT');
    assert.ok(released);
});

test('tutors can create center clusters and notify admin', async () => {
    queries.length = 0;
    const calls = [];
    let released = false;
    mockClient.connect = async () => ({
        query: async (sql, params) => {
            calls.push({ sql, params });
            return { rows: /RETURNING cluster_id/.test(sql) ? [{ cluster_id: params[0] }] : [] };
        },
        release: () => { released = true; }
    });
    const result = await createClusterModel(
        { user_mail: 'tutor@example.test', role: 102, centre_id: 'institution-a' },
        { cluster_name: 'Tutor cluster', planes: ['Transthalamic plane'], measurements: ['BPD'] }
    );
    assert.equal(result.code, 200);
    const insert = calls.find(({ sql }) => /INSERT INTO public\.clusters/.test(sql));
    assert.equal(insert.params[5], 'institution');
    assert.equal(insert.params[6], 'institution-a');
    assert.equal(insert.params[7], 'tutor@example.test');
    assert.ok(queries.some(({ sql }) => /INSERT INTO public\.admin_activity_notifications/.test(sql)));
    assert.ok(released);
});

test('role 101 can read institution-scoped clusters', async () => {
    queries.length = 0;
    const result = await getClustersModel({
        role: 101,
        user_mail: 'admin@example.test',
        centre_id: '11111111-1111-1111-1111-111111111111'
    });

    assert.equal(result.code, 200);
    const select = queries.find(({ sql }) => /GROUP BY c\.cluster_id/.test(sql));
    assert.match(select.sql, /c\.owner_centre_id = \$1/);
    assert.deepEqual(select.params, ['11111111-1111-1111-1111-111111111111']); 
});

test('tutors can read all clusters in their center and default/super_admin clusters, while trainees cannot', async () => {
    queries.length = 0;
    const result = await getClustersModel({
        role: 102,
        user_mail: 'tutor@example.test',
        centre_id: '11111111-1111-1111-1111-111111111111'
    });

    assert.equal(result.code, 200);
    const select = queries.find(({ sql }) => /GROUP BY c\.cluster_id/.test(sql));
    assert.deepEqual(select.params, ['11111111-1111-1111-1111-111111111111']);
    assert.match(select.sql, /c\.owner_centre_id = \$1/);
    assert.match(select.sql, /c\.owner_scope = 'super_admin'/);
    assert.match(select.sql, /c\.owner_centre_id IS NULL/);
    assert.match(select.sql, /AS created_by_name/);
    assert.match(select.sql, /'added_by'/);

    queries.length = 0;
    const unscopedTutor = await getClustersModel({
        role: 102,
        user_mail: 'tutor@example.test',
        centre_id: null
    });
    assert.equal(unscopedTutor.code, 200);
    const defaultSelect = queries.find(({ sql }) => /GROUP BY c\.cluster_id/.test(sql));
    assert.deepEqual(defaultSelect.params, []);
    assert.match(defaultSelect.sql, /c\.owner_centre_id IS NULL/);

    const trainee = await getClustersModel({
        role: 103,
        user_mail: 'trainee@example.test',
        centre_id: '11111111-1111-1111-1111-111111111111'
    });

    assert.equal(trainee.code, 403);
});

test('tutors can edit center clusters and notify admin with details of what changed, but cannot delete clusters', async () => {
    queries.length = 0;
    const calls = [];
    mockClient.connect = async () => ({
        query: async (sql, params) => {
            calls.push({ sql, params });
            if (/SELECT cluster_id/.test(sql)) {
                return {
                    rows: [{
                        cluster_id: 'cluster-a',
                        cluster_name: 'Cluster A',
                        fetal_presentation: 'Cephalic_left',
                        planes: ['Plane 1'],
                        measurements: ['BPD'],
                        owner_scope: 'institution',
                        owner_centre_id: 'institution-a'
                    }]
                };
            }
            return { rows: [] };
        },
        release: () => {}
    });
    const tutor = { role: 102, centre_id: 'institution-a', user_mail: 'tutor@example.test' };
    const updated = await updateClusterModel(tutor, 'cluster-a', {
        cluster_name: 'Cluster B',
        planes: ['Plane 1', 'Plane 2'],
        measurements: ['HC']
    });
    assert.equal(updated.code, 200);
    assert.ok(calls.some(({ sql }) => /updated_by = \$6/.test(sql)));
    const notifInsert = queries.find(({ sql }) => /INSERT INTO public\.admin_activity_notifications/.test(sql));
    assert.ok(notifInsert);
    assert.match(notifInsert.params[7], /Changed: cluster name \("Cluster A" → "Cluster B"\); planes \(added Plane 2\); measurements \(added HC; removed BPD\)/);
    const { deleteClusterModel } = require('../model/clusterModel');
    assert.equal((await deleteClusterModel(tutor, 'cluster-a')).code, 403);
});

test('cluster creation rejects tutors outside the center before inserting', async () => {
    const calls = [];
    mockClient.connect = async () => ({
        query: async (sql) => { calls.push(sql); return { rows: [] }; },
        release: () => {}
    });
    const result = await createClusterModel({ role: 101, centre_id: 'institution-a' }, {
        cluster_name: 'New cluster', planes: ['Transthalamic plane'], tutor_emails: ['outside@example.test']
    });
    assert.equal(result.code, 400);
    assert.equal(calls.at(-1), 'ROLLBACK');
    assert.ok(!calls.some(sql => /INSERT INTO public\.clusters/.test(sql)));
});

test('assigned tutor transform creates a new linked volume and preserves the source', async () => {
    const calls = [];
    const sourceId = '11111111-1111-1111-1111-111111111111';
    const copyId = '22222222-2222-2222-2222-222222222222';
    mockClient.connect = async () => ({
        query: async (sql, params) => {
            calls.push({ sql, params });
            if (/SELECT v\.volume_id FROM public\.clusters/.test(sql)) return { rows: [{ volume_id: sourceId }] };
            if (/INSERT INTO public\.volumes/.test(sql)) return { rows: [{ volume_id: copyId }] };
            return { rows: [] };
        },
        release: () => {}
    });
    const volumePath = require.resolve('../model/Volumem');
    const previous = require.cache[volumePath];
    require.cache[volumePath] = { id: volumePath, filename: volumePath, loaded: true,
        exports: { volumeConversionModel: async (_user, id) => ({ code: 200, status: id === copyId ? 'RUNNING' : 'WRONG' }) } };
    try {
        const result = await transformClusterVolumeModel({ role: 102, centre_id: 'institution-a', user_mail: 'tutor@example.test' }, 'cluster-a', sourceId);
        assert.equal(result.code, 200);
        assert.equal(result.data.volume_id, copyId);
        assert.equal(result.data.status, 'RUNNING');
        assert.ok(calls.some(({ sql }) => /INSERT INTO public\.cluster_volume_transforms/.test(sql)));
        assert.ok(calls.some(({ sql }) => /INSERT INTO public\.cluster_volumes/.test(sql)));
        assert.ok(!calls.some(({ sql }) => /UPDATE public\.volumes/.test(sql)));
        assert.equal(calls.at(-1).sql, 'COMMIT');
    } finally {
        if (previous) require.cache[volumePath] = previous;
        else delete require.cache[volumePath];
    }
});

test('tutor transform rejects clusters or volumes outside the center', async () => {
    const calls = [];
    mockClient.connect = async () => ({
        query: async (sql, params) => { calls.push({ sql, params }); return { rows: [] }; },
        release: () => {}
    });
    const result = await transformClusterVolumeModel({ role: 102, centre_id: 'institution-b', user_mail: 'other@example.test' },
        'cluster-a', '11111111-1111-1111-1111-111111111111');
    assert.equal(result.code, 404);
    assert.ok(calls.some(({ sql }) => /c\.owner_centre_id = \$3/.test(sql)));
    assert.ok(!calls.some(({ sql }) => /INSERT INTO public\.volumes/.test(sql)));
    assert.equal(calls.at(-1).sql, 'ROLLBACK');
});

test('role 101 cluster detail is scoped by id and centre', async () => {
    queries.length = 0;
    const result = await getClusterByIdModel({
        role: 101,
        user_mail: 'admin@example.test',
        centre_id: '11111111-1111-1111-1111-111111111111'
    }, 'cluster-a');

    assert.equal(result.code, 200);
    const select = queries.find(({ sql }) => /c\.cluster_id = \$1/.test(sql));
    assert.deepEqual(select.params, [
        'cluster-a',
        '11111111-1111-1111-1111-111111111111'
    ]);
});

test('role 101 can fetch isolated recordings for a cluster', async () => {
    queries.length = 0;
    const result = await getClusterRecordingsModel({
        role: 101,
        user_mail: 'admin@example.test',
        centre_id: '11111111-1111-1111-1111-111111111111'
    }, 'cluster-a');

    assert.equal(result.code, 200);
    const select = queries.find(({ sql }) => /c\.cluster_id = \$1/.test(sql));
    assert.deepEqual(select.params, [
        'cluster-a',
        '11111111-1111-1111-1111-111111111111'
    ]);
});

test('role 101 can fetch isolated recording counts for clusters', async () => {
    queries.length = 0;
    const result = await getClusterRecordingCountsModel({
        role: 101,
        user_mail: 'admin@example.test',
        centre_id: '11111111-1111-1111-1111-111111111111'
    });

    assert.equal(result.code, 200);
    const select = queries.find(({ sql }) => /c\.owner_centre_id = \$1/.test(sql));
    assert.deepEqual(select.params, ['11111111-1111-1111-1111-111111111111']);
});

test('admin notifications record instructor cluster/download actions scoped by centre and admins can list and mark read', async () => {
    const {
        notifyAdminOfInstructorAction,
        listAdminNotifications,
        markAdminNotificationRead,
        markAllAdminNotificationsRead
    } = require('../model/adminNotificationsm');

    queries.length = 0;
    const ignored = await notifyAdminOfInstructorAction(
        { role: 101, user_mail: 'admin@example.test', centre_id: 'centre-a' },
        { eventType: 'cluster_updated', message: 'Should not notify for admin action' }
    );
    assert.equal(ignored, null);
    assert.equal(queries.length, 0);

    const notificationId = await notifyAdminOfInstructorAction(
        { role: 102, user_mail: 'tutor@example.test', user_name: 'Dr. Tutor', centre_id: 'centre-a' },
        { eventType: 'cluster_file_downloaded', title: 'File downloaded', message: 'Tutor downloaded JSON', entityType: 'cluster', entityId: 'cluster-a' }
    );
    assert.ok(notificationId);
    const insertCall = queries.find(({ sql }) => /INSERT INTO public\.admin_activity_notifications/.test(sql));
    assert.ok(insertCall);
    assert.equal(insertCall.params[1], 'centre-a');
    assert.equal(insertCall.params[5], 'cluster_file_downloaded');

    queries.length = 0;
    await listAdminNotifications({ role: 101, user_mail: 'admin@example.test', centre_id: 'centre-a' });
    const listCall = queries.find(({ sql }) => /SELECT \* FROM public\.admin_activity_notifications/.test(sql));
    assert.deepEqual(listCall.params, ['centre-a']);

    await markAdminNotificationRead({ role: 101, user_mail: 'admin@example.test', centre_id: 'centre-a' }, notificationId);
    await markAllAdminNotificationsRead({ role: 101, user_mail: 'admin@example.test', centre_id: 'centre-a' });
    assert.ok(queries.some(({ sql }) => /UPDATE public\.admin_activity_notifications\s+SET is_read = true/.test(sql)));
});
