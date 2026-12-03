const express = require('express');
const multer = require('multer');
const irobRouter = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// const {
//     submit,
//     start,
//     end,
//     complete,
// } = require('../controllers/learningResourceController');
const { irobsubmit } = require('../controller/irobController');
// ─── MIND SPARKS & OB BOOSTERS ───────────────────────────────────────────────
// Same Submit / Start / End APIs for all resources under these categories

irobRouter.post('/submit-msob', upload.any(), irobsubmit);
module.exports = irobRouter;