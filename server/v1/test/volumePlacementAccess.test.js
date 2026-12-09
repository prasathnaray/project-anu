const test = require('node:test');
const assert = require('node:assert/strict');

const volumeId = '99632c73-6ec0-43b5-bafc-28000629d469';
const trainee = {
    role: 103,
    user_mail: 'assigned@example.test',
    centre_id: '01c69bd1-d62e-483e-b09f-f14a2f0f43ed'
};
const calls = [];
const connectionPath = require.resolve('../utils/conn');
require.cache[connectionPath] = {
    id: connectionPath,
    filename: connectionPath,
    loaded: true,
    exports: {
        query: async (sql, params) => {
            calls.push({ sql, params });
            if (/SELECT EXISTS/.test(sql)) {
                return { rows: [{ allowed: params[0] === volumeId && params[2] === trainee.user_mail && params[1] === trainee.centre_id }] };
            }
            return { rows: [{ volume_id: volumeId, placed_url: 'projectanu/placement.json' }] };
        }
    }
};

const { getVolumePlacementsModel } = require('../model/Volumem');

test('assigned trainee can read placement for a cluster volume', async () => {
    calls.length = 0;
    const result = await getVolumePlacementsModel(trainee, volumeId);
    assert.equal(result.code, 200);
    assert.equal(result.data[0].placed_url, 'projectanu/placement.json');
    assert.deepEqual(calls[0].params, [volumeId, trainee.centre_id, trainee.user_mail]);
    assert.match(calls[0].sql, /cv\.cluster_id = cm\.cluster_id AND cv\.volume_id = v\.volume_id/);
    assert.match(calls[0].sql, /cm\.student_ids \? \$3/);
    assert.match(calls[0].sql, /cm\.batch_id = ANY\(bpd\.batch_id\)/);
    assert.match(calls[0].sql, /cm\.owner_centre_id = \$2::uuid/);
});

test('trainee listing and other users or volumes remain forbidden', async () => {
    calls.length = 0;
    assert.equal((await getVolumePlacementsModel(trainee)).code, 403);
    assert.equal(calls.length, 0);

    assert.equal((await getVolumePlacementsModel({ ...trainee, user_mail: 'other@example.test' }, volumeId)).code, 403);
    assert.equal((await getVolumePlacementsModel(trainee, '11111111-1111-4111-8111-111111111111')).code, 403);
    assert.equal((await getVolumePlacementsModel({ ...trainee, centre_id: '22222222-2222-4222-8222-222222222222' }, volumeId)).code, 403);
    assert.equal(calls.length, 3);
});
