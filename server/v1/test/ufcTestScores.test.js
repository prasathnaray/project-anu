const test = require('node:test');
const assert = require('node:assert/strict');

const resourceId = '123e4567-e89b-42d3-a456-426614174000';
const scores = { challenge_1_score: 8, challenge_2_score: 7.5, challenge_3_score: 9, overall_score: 8.2 };
const records = new Map();
let queryCount = 0;

require.cache[require.resolve('../utils/conn')] = {
    id: require.resolve('../utils/conn'),
    filename: require.resolve('../utils/conn'),
    loaded: true,
    exports: {
        query: async (sql, params) => {
            queryCount++;
            const key = `${params[0]}:${params[1]}`;
            if (sql.includes('INSERT INTO public.ufc_test_scores')) {
                assert.match(sql, /upper\(trim\(cd\.certificate_name\)\) = 'UFC'/);
                if (params[1] !== resourceId) return { rows: [] };
                const record = {
                    resource_id: params[1],
                    challenge_1_score: String(params[2]),
                    challenge_2_score: String(params[3]),
                    challenge_3_score: String(params[4]),
                    overall_score: String(params[5]),
                    updated_at: new Date()
                };
                records.set(key, record);
                return { rows: [record] };
            }
            assert.match(sql, /WHERE user_id = \$1 AND resource_id = \$2/);
            return { rows: records.has(key) ? [records.get(key)] : [] };
        }
    }
};

const { saveUfcTest, getUfcTest } = require('../controller/ufcTestController');

function response() {
    return {
        statusCode: 200,
        status(code) { this.statusCode = code; return this; },
        json(body) { this.body = body; return this; }
    };
}

const request = (user, body = scores, id = resourceId) => ({
    user: { user_mail: user }, params: { resourceId: id }, body
});

test('rejects invalid scores and resource IDs without querying', async () => {
    const invalidScore = response();
    await saveUfcTest(request('trainee@example.test', { ...scores, challenge_2_score: -1 }), invalidScore);
    assert.equal(invalidScore.statusCode, 400);

    const invalidId = response();
    await getUfcTest(request('trainee@example.test', scores, 'bad-id'), invalidId);
    assert.equal(invalidId.statusCode, 400);
    assert.equal(queryCount, 0);
});

test('saves numeric scores and scopes reads to the authenticated user', async () => {
    const saved = response();
    await saveUfcTest(request('trainee@example.test'), saved);
    assert.equal(saved.statusCode, 200);
    assert.equal(saved.body.challenge_2_score, 7.5);
    assert.equal(typeof saved.body.overall_score, 'number');

    const own = response();
    await getUfcTest(request('trainee@example.test'), own);
    assert.equal(own.statusCode, 200);
    assert.equal(own.body.resource_id, resourceId);

    const anotherUser = response();
    await getUfcTest(request('other@example.test'), anotherUser);
    assert.equal(anotherUser.statusCode, 404);
});
