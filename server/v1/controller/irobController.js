const { submitActivity } = require('../model/irobm');
const { randomUUID } = require('crypto');

const parseOptionalBoolean = (value) => {
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') {
        const normalized = value.trim().toLowerCase();
        if (normalized === 'true') return true;
        if (normalized === 'false') return false;
        if (normalized === '') return undefined;
    }
    return value;
};

const parseOptionalNumber = (value) => {
    if (typeof value === 'number') return Number.isFinite(value) ? value : undefined;
    if (typeof value === 'string') {
        const trimmed = value.trim();
        if (trimmed === '') return undefined;
        const parsed = Number(trimmed);
        return Number.isFinite(parsed) ? parsed : value;
    }
    return value;
};

const parseMatchPayload = (value) => {
    if (typeof value === 'string') {
        const trimmed = value.trim();
        if (!trimmed) return undefined;
        try {
            return JSON.parse(trimmed);
        } catch {
            return value;
        }
    }
    return value;
};

const buildPayload = (resourceType, body) => {
    switch (resourceType) {
        case 'TYPE1':
            return {
                resourceType,
                sessionId: body.sessionId,
                resourceId: body.resourceId,
                questionNo: parseOptionalNumber(body.questionNo),
                optionChosen: body.optionChosen,
                isCorrect: parseOptionalBoolean(body.isCorrect),
            };

        case 'MATCHING':
            return {
                resourceType,
                sessionId: body.sessionId,
                resourceId: body.resourceId,
                questionNo: parseOptionalNumber(body.questionNo),
                matchPayload: parseMatchPayload(body.payload),
                isCorrect: parseOptionalBoolean(body.isCorrect),
            };

        case 'WORDSEARCH':
            return {
                resourceType,
                sessionId: body.sessionId,
                resourceId: body.resourceId,
                questionNo: parseOptionalNumber(body.questionNo),
                timeTaken: parseOptionalNumber(body.timeTaken),
                hasTakenClue: parseOptionalBoolean(body.hasTakenClue),
            };

        case 'CROSSWORD':
            return {
                resourceType,
                sessionId: body.sessionId,
                resourceId: body.resourceId,
                totalTimeTaken: parseOptionalNumber(body.totalTimeTaken),
            };

        case 'PROBEMOVEMENTS':
            return {
                resourceType,
                sessionId: body.sessionId,
                resourceId: body.resourceId,
                totalTimeTaken: parseOptionalNumber(body.totalTimeTaken),
            };

        default:
            return null;
    }
};

const irobsubmit = async (req, res) => {
    try {
        const body = req.body || {};
        const rawResourceType = typeof body.resourceType === 'string' ? body.resourceType.trim() : body.resourceType;
        const resourceId = typeof body.resourceId === 'string' ? body.resourceId.trim() : body.resourceId;
        const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : body.sessionId;
        const { resourceType: _rt, resourceId: _rid, sessionId: _sid, ...rest } = body;

        if (!rawResourceType) {
            return res.status(400).json({
                status: 'Bad Request',
                code: 400,
                message: 'resourceType is required',
            });
        }

        if (!resourceId) {
            return res.status(400).json({
                status: 'Bad Request',
                code: 400,
                message: 'resourceId is required',
            });
        }

        // if (!sessionId) {
        //     return res.status(400).json({
        //         status: 'Bad Request',
        //         code: 400,
        //         message: 'sessionId is required',
        //     });
        // }
        const resolvedSessionId = sessionId || randomUUID();
        const payload = buildPayload(String(rawResourceType).toUpperCase(), { ...rest, resourceId, sessionId: resolvedSessionId });

        if (!payload) {
            return res.status(400).json({
                status: 'Bad Request',
                code: 400,
                message: `Unknown resourceType: ${rawResourceType}`,
            });
        }

        const result = await submitActivity(req.user, payload);

        return res.status(200).json({
            status: 'Success',
            code: 200,
            message: 'Activity submitted successfully',
            data: result.rows,
        });
    } catch (err) {
        console.error('[submit] Error:', err);
        return res.status(500).json({ status: 'Error', code: 500, message: err.message });
    }
};
module.exports = { irobsubmit };
