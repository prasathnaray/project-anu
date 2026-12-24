const express = require('express');
const volumeRecordingRouter = express.Router();
const { volRecordingC, getRecordingsController } = require('../controller/volumeController');
const multer = require('multer');

// Configure multer for memory storage
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        files: 151 // Allow up to 50 JSON, 50 audio, 50 image, and 1 manifest file
    }
});

volumeRecordingRouter.get('/recordings', getRecordingsController);

// Route with multiple file upload middleware
// Both recording types accept repeated recording/audio/image files and one manifest.
volumeRecordingRouter.post('/uploadvolumerecording',
    upload.fields([
        { name: 'recording_file', maxCount: 50 },
        { name: 'audio_file', maxCount: 50 },
        { name: 'images', maxCount: 50 },
        { name: 'manifest_file', maxCount: 1 }
    ]),
    volRecordingC
);

module.exports = volumeRecordingRouter;
