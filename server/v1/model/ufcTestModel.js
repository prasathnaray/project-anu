const client = require('../utils/conn');

function scoreRecord(row) {
    if (!row) return null;
    return {
        ...row,
        challenge_1_score: Number(row.challenge_1_score),
        challenge_2_score: Number(row.challenge_2_score),
        challenge_3_score: Number(row.challenge_3_score),
        overall_score: Number(row.overall_score)
    };
}

async function upsertUfcTest(userId, resourceId, scores) {
    const result = await client.query(`
        INSERT INTO public.ufc_test_scores
            (user_id, resource_id, challenge_1_score, challenge_2_score, challenge_3_score, overall_score)
        SELECT $1, rd.resource_id, $3, $4, $5, $6
        FROM public.resource_data rd
        JOIN public.learning_module lm ON lm.learning_module_id = rd.learning_module_id
        JOIN public.certification_data cd ON cd.certificate_id = lm.certificate_id
        WHERE rd.resource_id = $2 AND upper(trim(cd.certificate_name)) = 'UFC'
        LIMIT 1
        ON CONFLICT (user_id, resource_id) DO UPDATE SET
            challenge_1_score = EXCLUDED.challenge_1_score,
            challenge_2_score = EXCLUDED.challenge_2_score,
            challenge_3_score = EXCLUDED.challenge_3_score,
            overall_score = EXCLUDED.overall_score,
            updated_at = now()
        RETURNING resource_id, challenge_1_score, challenge_2_score, challenge_3_score, overall_score, updated_at
    `, [userId, resourceId, scores.challenge_1_score, scores.challenge_2_score, scores.challenge_3_score, scores.overall_score]);
    return scoreRecord(result.rows[0]);
}

async function findUfcTest(userId, resourceId) {
    const result = await client.query(`
        SELECT resource_id, challenge_1_score, challenge_2_score, challenge_3_score, overall_score, updated_at
        FROM public.ufc_test_scores WHERE user_id = $1 AND resource_id = $2
    `, [userId, resourceId]);
    return scoreRecord(result.rows[0]);
}

module.exports = { upsertUfcTest, findUfcTest };
