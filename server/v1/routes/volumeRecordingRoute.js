const express = require('express');
const volumeRecordingRouter = express.Router();
const { volRecordingC, getRecordingsController } = require('../controller/volumeController');
const multer = require('multer');

// Configure multer for memory storage
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        files: 91 // Allow up to 30 JSON, 30 audio, 30 image, and 1 manifest file
    }
});

volumeRecordingRouter.get('/recordings', getRecordingsController);

// Route with multiple file upload middleware
// Both recording types accept repeated recording/audio/image files and one manifest.
volumeRecordingRouter.post('/uploadvolumerecording',
    upload.fields([
        { name: 'recording_file', maxCount: 30 },
        { name: 'audio_file', maxCount: 30 },
        { name: 'images', maxCount: 30 },
        { name: 'manifest_file', maxCount: 1 }
    ]),
    volRecordingC
);

module.exports = volumeRecordingRouter;
