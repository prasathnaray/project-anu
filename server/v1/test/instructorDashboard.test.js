const test = require('node:test');
const assert = require('node:assert/strict');

const queries = [];
let mockBatchIds = [{ b_id: 'batch-1' }];

let mockSchemaColumns = [];

const mockClient = {
    query: (sql, params, cb) => {
        if (typeof params === 'function') {
            cb = params;
            params = [];
        }
        queries.push({ sql, params });

        if (/FROM information_schema\.columns/.test(sql)) {
            return cb(null, { rows: mockSchemaColumns });
        }
        if (/SELECT DISTINCT bd\.batch_id AS b_id/.test(sql)) {
            return cb(null, { rows: mockBatchIds });
        }
        if (/SELECT COUNT\(DISTINCT vcl\.volume_id\)::int AS total_volumes/.test(sql)) {
            return cb(null, { rows: [{ total_volumes: 3 }] });
        }
        if (/SELECT DISTINCT ON \(vcl\.volume_id\)/.test(sql)) {
            return cb(null, {
                rows: [
                    { volume_id: 'v-small', volume_name: 'Small', size_mb: '0', size_kb: 512 },
                    { volume_id: 'v-big', volume_name: 'Big', size_mb: '14.5', size_kb: 14848 }
                ]
            });
        }
        if (/AS total_trainees/.test(sql)) {
            return cb(null, { rows: [{ total_trainees: 4 }] });
        }
        if (/AS progress_percentage/.test(sql)) {
            return cb(null, {
                rows: [
                    { batch_name: 'Batch 1', total_resources: 10, completed_resources: 5, progress_percentage: '50.00' }
                ]
            });
        }
        if (/AS completed_count/.test(sql)) {
            return cb(null, {
                rows: [
                    { user_name: 'Alice', user_email: 'alice@example.test', completed_count: 5 }
                ]
            });
        }
        if (/BOOL_OR\(COALESCE\(ae\.is_completed, TRUE\)\) AS is_completed/.test(sql)) {
            return cb(null, {
                rows: [
                    {
                        user_name: 'Alice',
                        resource_name: 'Plane 5',
                        updated_at: '2026-12-10T06:00:00.000Z',
                        is_completed: true
                    }
                ]
            });
        }
        return cb(null, { rows: [] });
    }
};

const connectionPath = require.resolve('../utils/conn');
require.cache[connectionPath] = {
    id: connectionPath,
    filename: connectionPath,
    loaded: true,
    exports: mockClient
};

const { getDashboardDatam } = require('../model/dashboardm');

test('instructor dashboard returns batch progress via learning_module, volume stats via volumeReadScope, top trainees, and recent activity', async () => {
    queries.length = 0;
    mockBatchIds = [{ b_id: 'batch-1' }];

    const data = await getDashboardDatam({
        user_mail: 'tutor@example.test',
        role: 102,
        centre_id: '11111111-1111-1111-1111-111111111111'
    });

    assert.equal(data.totalTrainees, 4);
    assert.equal(data.totalBatches, 1);
    assert.equal(data.totalVolumes, 3);
    assert.deepEqual(
        data.volumeSizes.map((v) => v.volume_id),
        ['v-big', 'v-small']
    );
    assert.equal(data.batchProgress[0].progress_percentage, '50.00');
    assert.equal(data.topTrainees[0].user_name, 'Alice');
    assert.equal(data.recentActivity[0].resource_name, 'Plane 5');

    const batchProgressSql = queries.find((q) => /AS progress_percentage/.test(q.sql))?.sql || '';
    assert.match(batchProgressSql, /JOIN learning_module lm ON lm\.certificate_id = bc\.certificate_id/);
    assert.match(batchProgressSql, /LOWER\(TRIM\(/);

    const volumeStatsSql = queries.find((q) => /SELECT DISTINCT ON \(vcl\.volume_id\)/.test(q.sql))?.sql || '';
    assert.match(volumeStatsSql, /owner_scope = 'institution'/);
    assert.match(volumeStatsSql, /owner_scope = 'super_admin'/);

    const recentActivitySql = queries.find((q) => /AS is_completed/.test(q.sql))?.sql || '';
    assert.match(recentActivitySql, /FROM progress_data pd/);
    assert.match(recentActivitySql, /FROM activity_submissions ass/);
});

test('instructor dashboard includes sessions, practice_results, ii_test_attempts_logs, test_attempts_logs, and activity_logs when present in schema', async () => {
    queries.length = 0;
    mockBatchIds = [{ b_id: 'batch-1' }];
    mockSchemaColumns = [
        { table_name: 'sessions', column_name: 'user_id' },
        { table_name: 'sessions', column_name: 'resource_id' },
        { table_name: 'sessions', column_name: 'created_at' },
        { table_name: 'practice_results', column_name: 'user_id' },
        { table_name: 'practice_results', column_name: 'resource_id' },
        { table_name: 'ii_test_attempts_logs', column_name: 'user_id' },
        { table_name: 'ii_test_attempts_logs', column_name: 'resource_id' },
        { table_name: 'ii_test_attempts_logs', column_name: 'is_completed' },
        { table_name: 'ii_test_attempts_logs', column_name: 'completed_time' },
        { table_name: 'test_attempts_logs', column_name: 'user_id' },
        { table_name: 'test_attempts_logs', column_name: 'r_id' },
        { table_name: 'activity_logs', column_name: 'user_id' },
        { table_name: 'activity_logs', column_name: 'created_at' }
    ];

    const data = await getDashboardDatam({
        user_mail: 'tutor@example.test',
        role: 102,
        centre_id: '11111111-1111-1111-1111-111111111111'
    });

    assert.equal(data.batchProgress[0].progress_percentage, '50.00');
    const batchSql = queries.find((q) => /AS progress_percentage/.test(q.sql))?.sql || '';
    assert.match(batchSql, /FROM activity_logs al/);
    assert.match(batchSql, /batch_activity_items/);

    const topSql = queries.find((q) => /AS completed_count/.test(q.sql))?.sql || '';
    assert.match(topSql, /FROM sessions/);
    assert.match(topSql, /FROM practice_results/);
    assert.match(topSql, /FROM ii_test_attempts_logs/);
    assert.match(topSql, /FROM test_attempts_logs/);
    assert.match(topSql, /FROM activity_logs al/);

    const recentSql = queries.find((q) => /AS is_completed/.test(q.sql))?.sql || '';
    assert.match(recentSql, /FROM sessions s/);
    assert.match(recentSql, /FROM activity_logs al/);
    mockSchemaColumns = [];
});

test('instructor dashboard still returns volume stats when instructor has no batches', async () => {
    queries.length = 0;
    mockBatchIds = [];

    const data = await getDashboardDatam({
        user_mail: 'tutor@example.test',
        role: 102,
        centre_id: '11111111-1111-1111-1111-111111111111'
    });

    assert.equal(data.totalTrainees, 0);
    assert.equal(data.totalBatches, 0);
    assert.equal(data.totalVolumes, 3);
    assert.equal(data.volumeSizes.length, 2);
    assert.deepEqual(data.batchProgress, []);
    assert.deepEqual(data.topTrainees, []);
    assert.deepEqual(data.recentActivity, []);
});
