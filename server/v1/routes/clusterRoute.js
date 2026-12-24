const express = require('express');
const multer = require('multer');
const {
    getClustersController,
    getClusterByIdController,
    getClusterRecordingsController,
    getClusterRecordingCountsController,
    getClusterRecordingDownloadController,
    uploadClusterRecordingController,
    replaceClusterRecordingController,
    createClusterController,
    updateClusterController,
    deleteClusterController,
    getClusterTutorsController,
    transformClusterVolumeController,
    getAdminNotificationsController,
    markAdminNotificationReadController,
    markAllAdminNotificationsReadController
} = require('../controller/clusterController');

const clusterRouter = express.Router();
const directRecordingUpload = require('../controller/directRecordingUpload');
clusterRouter.post('/clusters/:cluster_id/recordings/prepare', directRecordingUpload.prepare);
clusterRouter.post('/clusters/:cluster_id/recordings/complete', directRecordingUpload.complete);

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        files: 151 // Allow up to 50 JSON, 50 audio, 50 image, and 1 manifest file
    }
});

// List all cluster data (like /get-volumes for volumes)
clusterRouter.get('/clusters', getClustersController);
clusterRouter.get('/clusters/tutors', getClusterTutorsController);
clusterRouter.get('/get-clusters', getClustersController);
clusterRouter.get('/cluster', getClustersController);

// Recordings are isolated separately (like /volumes/:volume_id/recordings and /volume-recording-counts)
clusterRouter.get('/clusters/recording-counts', getClusterRecordingCountsController);
clusterRouter.get('/cluster-recording-counts', getClusterRecordingCountsController);
clusterRouter.get('/clusters/recordings', getClusterRecordingsController);
clusterRouter.get('/cluster-recordings', getClusterRecordingsController);
clusterRouter.get('/clusters/:cluster_id/recordings', getClusterRecordingsController);
clusterRouter.get('/clusters/:cluster_id/shadow-recordings', (req, res) => {
    req.query.recording_type = 'shadow';
    return getClusterRecordingsController(req, res);
});
clusterRouter.get('/clusters/:cluster_id/step-recordings', (req, res) => {
    req.query.recording_type = 'step';
    return getClusterRecordingsController(req, res);
});
clusterRouter.get('/clusters/:cluster_id/recording-counts', getClusterRecordingCountsController);
clusterRouter.get('/clusters/:cluster_id/recordings/:recording_id/download', getClusterRecordingDownloadController);
clusterRouter.post('/clusters/:cluster_id/volumes/:volume_id/transform', transformClusterVolumeController);

const recordingUploadFields = upload.fields([
    { name: 'recording_file', maxCount: 50 },
    { name: 'recording_files', maxCount: 50 },
    { name: 'rec_files', maxCount: 50 },
    { name: 'audio_file', maxCount: 50 },
    { name: 'audio_files', maxCount: 50 },
    { name: 'images', maxCount: 50 },
    { name: 'image_files', maxCount: 50 },
    { name: 'manifest_file', maxCount: 1 },
    { name: 'manifest', maxCount: 1 }
]);

// Upload cluster recording files (JSON, audio, image, manifest)
clusterRouter.post('/clusters/:cluster_id/recordings',
    recordingUploadFields,
    uploadClusterRecordingController
);

// Replace / update cluster recording files (JSON, audio, image, manifest)
clusterRouter.put('/clusters/:cluster_id/recordings/:recording_id',
    recordingUploadFields,
    replaceClusterRecordingController
);

clusterRouter.post('/clusters/:cluster_id/recordings/replace',
    recordingUploadFields,
    replaceClusterRecordingController
);

clusterRouter.put('/clusters/:cluster_id/recordings/replace',
    recordingUploadFields,
    replaceClusterRecordingController
);

clusterRouter.post('/clusters/recordings/replace',
    recordingUploadFields,
    replaceClusterRecordingController
);

clusterRouter.put('/clusters/recordings/replace',
    recordingUploadFields,
    replaceClusterRecordingController
);

// Admin notifications for instructor cluster/file actions
clusterRouter.get('/admin/notifications', getAdminNotificationsController);
clusterRouter.patch('/admin/notifications/read-all', markAllAdminNotificationsReadController);
clusterRouter.patch('/admin/notifications/:notification_id/read', markAdminNotificationReadController);

// Single cluster details & mutations
clusterRouter.get('/clusters/:cluster_id', getClusterByIdController);
clusterRouter.get('/cluster/:cluster_id', getClusterByIdController);
clusterRouter.post('/clusters', createClusterController);
clusterRouter.post('/cluster', createClusterController);
clusterRouter.post('/create-cluster', createClusterController);
clusterRouter.post('/add-cluster', createClusterController);
clusterRouter.put('/clusters/:cluster_id', updateClusterController);
clusterRouter.put('/cluster/:cluster_id', updateClusterController);
clusterRouter.delete('/clusters/:cluster_id', deleteClusterController);
clusterRouter.delete('/cluster/:cluster_id', deleteClusterController);

module.exports = clusterRouter;
