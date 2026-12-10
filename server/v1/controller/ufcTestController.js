const { findUfcTest, upsertUfcTest } = require('../model/ufcTestModel');

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const scoreFields = ['challenge_1_score', 'challenge_2_score', 'challenge_3_score', 'overall_score'];

function validResourceId(req, res) {
    if (!uuidPattern.test(req.params.resourceId)) {
        res.status(400).json({ message: 'resourceId must be a UUID' });
        return false;
    }
    return true;
}

async function saveUfcTest(req, res) {
    if (!validResourceId(req, res)) return;
    const body = req.body || {};
    if (scoreFields.some(field => typeof body[field] !== 'number' || !Number.isFinite(body[field]) || body[field] < 0)) {
        return res.status(400).json({ message: 'All four scores must be finite, non-negative numbers' });
    }
    try {
        const record = await upsertUfcTest(req.user.user_mail, req.params.resourceId, body);
        if (!record) return res.status(404).json({ message: 'UFC resource not found' });
        return res.status(200).json(record);
    } catch (error) {
        console.error('Failed to save UFC test', error);
        return res.status(500).json({ message: 'Failed to save UFC test' });
    }
}

async function getUfcTest(req, res) {
    if (!validResourceId(req, res)) return;
    try {
        const record = await findUfcTest(req.user.user_mail, req.params.resourceId);
        if (!record) return res.status(404).json({ message: 'UFC test not found' });
        return res.status(200).json(record);
    } catch (error) {
        console.error('Failed to get UFC test', error);
        return res.status(500).json({ message: 'Failed to get UFC test' });
    }
}

module.exports = { saveUfcTest, getUfcTest };
