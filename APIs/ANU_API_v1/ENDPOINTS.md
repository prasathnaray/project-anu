# ANU v1 endpoint list

Fields below are names observed in handlers and are not a complete validation schema.

| Service | Method | Path | Access | Fields | Source |
| --- | --- | --- | --- | --- | --- |
| Main LMS | GET | `/health` | No shared bearer middleware | — | `server/v1/app.js:130` |
| Main LMS | GET | `/test` | Bearer token | — | `server/v1/app.js:173` |
| Main LMS | POST | `/api/v1/login` | No shared bearer middleware | body: email, password, user_email, user_mail, user_password | `server/v1/routes/Auth.js:5` |
| Main LMS | POST | `/api/v1/forgot-password` | No shared bearer middleware | body: reset_password_mail | `server/v1/routes/forgotpRoute.js:5` |
| Main LMS | POST | `/api/v1/account-verification/request` | No shared bearer middleware | body: email, purpose | `server/v1/routes/accountVerificationRoute.js:5` |
| Main LMS | POST | `/api/v1/account-verification/verify` | No shared bearer middleware | body: email, otp, purpose | `server/v1/routes/accountVerificationRoute.js:6` |
| Main LMS | POST | `/api/v1/refresh-token` | Refresh-token cookie / handler check | — | `server/v1/routes/refreshTokenRouter.js:5` |
| Main LMS | GET | `/api/v1/sessions/validate` | Bearer token | — | `server/v1/routes/sessionRoute.js:14` |
| Main LMS | GET | `/api/v1/sessions/me` | Bearer token | path: email | `server/v1/routes/sessionRoute.js:38` |
| Main LMS | GET | `/api/v1/sessions/users` | Bearer token | query: search | `server/v1/routes/sessionRoute.js:57` |
| Main LMS | GET | `/api/v1/sessions/users/:email` | Bearer token | path: email | `server/v1/routes/sessionRoute.js:72` |
| Main LMS | DELETE | `/api/v1/sessions/users/:email/:id` | Bearer token | path: email, id | `server/v1/routes/sessionRoute.js:90` |
| Main LMS | POST | `/api/v1/sessions/users/:email/logout-all` | Bearer token | path: email | `server/v1/routes/sessionRoute.js:104` |
| Main LMS | POST | `/api/v1/sessions/logout` | Bearer token | — | `server/v1/routes/sessionRoute.js:116` |
| Main LMS | POST | `/api/v1/send` | No shared bearer middleware | body: link, message, receiverId, senderId | `server/v1/routes/notificationRoutes.js:4` |
| Main LMS | POST | `/api/v1/tokenn` | Bearer token | — | `server/v1/routes/tokenIvsRoute.js:15` |
| Main LMS | POST | `/api/v1/streaming/publisher-session/:sessionId/activate` | Bearer token | path: sessionId | `server/v1/routes/streamingSessionRoute.js:15` |
| Main LMS | DELETE | `/api/v1/streaming/publisher-session/:sessionId` | Bearer token | path: sessionId | `server/v1/routes/streamingSessionRoute.js:16` |
| Main LMS | POST | `/api/v1/streaming/self-viewer-session` | Bearer token | — | `server/v1/routes/streamingSessionRoute.js:17` |
| Main LMS | POST | `/api/v1/streaming/viewer-session` | Bearer token | — | `server/v1/routes/streamingSessionRoute.js:18` |
| Main LMS | POST | `/api/v1/user-completion` | Bearer token | body: course_id, isCompleted, module_id, user_id | `server/v1/routes/progressRoute.js:4` |
| Main LMS | GET | `/api/v1/get-vr-data/:data_check` | Bearer token | path: data_check | `server/v1/routes/getVrDataRoute.js:4` |
| Main LMS | DELETE | `/api/v1/delete-batch/:batch_id` | Bearer token | path: batch_id | `server/v1/routes/deleteBatchRoute.js:4` |
| Main LMS | GET | `/api/v1/profile` | Bearer token | — | `server/v1/routes/profileRoute.js:5` |
| Main LMS | PATCH | `/api/v1/profile` | Bearer token | — | `server/v1/routes/profileRoute.js:6` |
| Main LMS | GET | `/api/v1/get-trainees` | Bearer token | query: limit, page | `server/v1/routes/getTraineesRoute.js:5` |
| Main LMS | PATCH | `/api/v1/disable-trainee/:user_mail/:status` | Bearer token | path: status, user_mail | `server/v1/routes/disableTraineeRoute.js:5` |
| Main LMS | POST | `/api/v1/create-batch` | Bearer token | body: batch_end_date, batch_name, batch_start_date, certification_data, curiculum_name | `server/v1/routes/createBatchRoute.js:5` |
| Main LMS | GET | `/api/v1/get-batches` | Bearer token | query: limit, page | `server/v1/routes/getBatchesRoute.js:4` |
| Main LMS | POST | `/api/v1/associate-batch` | Bearer token | body: batch_id, user_id | `server/v1/routes/associateBatchRoute.js:4` |
| Main LMS | GET | `/api/v1/batch-filter` | Bearer token | query: batch_name, instructor_name | `server/v1/routes/filterBatchRoute.js:4` |
| Main LMS | GET | `/api/v1/get-instructors` | Bearer token | query: limit, page | `server/v1/routes/getInstructorRoute.js:4` |
| Main LMS | GET | `/api/v1/get-dashboard-data` | Bearer token | — | `server/v1/routes/dashboardRoute.js:4` |
| Main LMS | DELETE | `/api/v1/delete-cur/:curiculum_id` | Bearer token | path: curiculum_id | `server/v1/routes/deleteCuriculumRoute.js:4` |
| Main LMS | POST | `/api/v1/create-trainee` | Bearer token | body: description, institution_name, status, user_batch, user_batch[], user_contact_num, user_dob, user_email, user_gender, user_name, user_password, user_role; files: file | `server/v1/routes/createtraineeRoute.js:6` |
| Main LMS | DELETE | `/api/v1/delete-trainee/:user_mail` | Bearer token | path: user_mail | `server/v1/routes/deleteTraineeRoute.js:4` |
| Main LMS | DELETE | `/api/v1/delete-ins/:user_mail` | Bearer token | path: user_mail | `server/v1/routes/deleteInstructorRoute.js:4` |
| Main LMS | POST | `/api/v1/create-curiculum` | Bearer token | body: curiculum_name | `server/v1/routes/curiculamRoute.js:4` |
| Main LMS | GET | `/api/v1/get-curiculum` | Bearer token | — | `server/v1/routes/getCuriculumRoute.js:4` |
| Main LMS | POST | `/api/v1/create-course` | Bearer token | body: certificate_name, curiculum_id | `server/v1/routes/createCourseRoute.js:4` |
| Main LMS | GET | `/api/v1/get-courses` | Bearer token | — | `server/v1/routes/GetCourseRoute.js:4` |
| Main LMS | GET | `/api/v1/get-cours-cur/:curiculum_id` | Bearer token | path: curiculum_id | `server/v1/routes/getCoursesByCurRoute.js:4` |
| Main LMS | DELETE | `/api/v1/delete-course/:course_id` | Bearer token | path: course_id | `server/v1/routes/deleteCourseRoute.js:4` |
| Main LMS | GET | `/api/v1/get-admins` | Bearer token | — | `server/v1/routes/getAdminsRoute.js:4` |
| Main LMS | POST | `/api/v1/tag-course` | Bearer token | body: certificate_id, user_id | `server/v1/routes/TagCourseRoute.js:4` |
| Main LMS | GET | `/api/v1/get-gender-ratio` | Bearer token | — | `server/v1/routes/getGendersRoutes.js:5` |
| Main LMS | POST | `/api/v1/request-course` | Bearer token | body: course_id | `server/v1/routes/RequestCourseRoute.js:4` |
| Main LMS | POST | `/api/v1/create-module` | Bearer token | body: chapter_name, course_id | `server/v1/routes/createModuleRoute.js:4` |
| Main LMS | GET | `/api/v1/get-module` | Bearer token | query: chapter_id | `server/v1/routes/getModuleRoute.js:4` |
| Main LMS | POST | `/api/v1/create-new-module` | Bearer token | body: chapter_id, module_name | `server/v1/routes/newModuleRoute.js:4` |
| Main LMS | POST | `/api/v1/sub-module` | Bearer token | body: module_id, submod_name | `server/v1/routes/subModuleRoute.js:4` |
| Main LMS | GET | `/api/v1/resource-completion` | Bearer token | query: is_completed, r_id | `server/v1/routes/moduleCompleteUserRoute.js:4` |
| Main LMS | GET | `/api/v1/get-chapter` | Bearer token | query: course_id | `server/v1/routes/getChapterRouter.js:4` |
| Main LMS | POST | `/api/v1/create-resource` | Bearer token | body: learning_module_id, resource_name, resource_type, topic | `server/v1/routes/createResourceRoute.js:4` |
| Main LMS | GET | `/api/v1/get-resources` | Bearer token | query: learning_module_id | `server/v1/routes/getResourcesRoute.js:4` |
| Main LMS | POST | `/api/v1/resources-mId` | Bearer token | body: module_id | `server/v1/routes/getResourcesByModuleIdsRoute.js:4` |
| Main LMS | GET | `/api/v1/user-stats` | Bearer token | — | `server/v1/routes/UserStatusRoute.js:4` |
| Main LMS | POST | `/api/v1/create-targeted-learning` | Bearer token | body: certificate_id, curiculum_id, end_date, learning_module_id, resource_type, resources_id, start_date, tar_name, trainee_id | `server/v1/routes/CreateTargetedLearningRoute.js:4` |
| Main LMS | GET | `/api/v1/tllist` | Bearer token | — | `server/v1/routes/getTargetedLearningRoute.js:4` |
| Main LMS | DELETE | `/api/v1/tl-delete/:targeted_learning_id` | Bearer token | path: targeted_learning_id | `server/v1/routes/deleteTargetedLearningRoute.js:4` |
| Main LMS | GET | `/api/v1/tllist-ind` | Bearer token | query: email, user_mail | `server/v1/routes/getIndividualTLRoute.js:4` |
| Main LMS | GET | `/api/v1/trainee/:people_id` | Bearer token | path: people_id; query: isVr | `server/v1/routes/induuidRoute.js:4` |
| Main LMS | PUT | `/api/v1/trainee/update` | Bearer token | query: batch_id, user_id | `server/v1/routes/updateTraineeRoute.js:4` |
| Main LMS | GET | `/api/v1/batch-individual/:batch_id` | Bearer token | path: batch_id | `server/v1/routes/IndBatchProfileRoute.js:4` |
| Main LMS | PUT | `/api/v1/instructor/update` | Bearer token | body: batch_id, user_id | `server/v1/routes/updateInstructorRoute.js:4` |
| Main LMS | POST | `/api/v1/volumes/:volume_id/enhance` | Bearer token | path: volume_id | `server/v1/routes/svUploadRouter.js:28` |
| Main LMS | GET | `/api/v1/volumes/:volume_id/enhancement/files` | Bearer token | path: volume_id | `server/v1/routes/svUploadRouter.js:29` |
| Main LMS | POST | `/api/v1/sv-upload/prepare` | Bearer token | body: animated_volume, field, filename, maternal_age, size | `server/v1/routes/svUploadRouter.js:30` |
| Main LMS | POST | `/api/v1/sv-upload/complete` | Bearer token | body: uploadToken | `server/v1/routes/svUploadRouter.js:31` |
| Main LMS | POST | `/api/v1/sv-upload` | Bearer token | body: animated_volume, description, maternal_age, measurements, plane, trimester, volume_fetal_presentation, volume_ga, volume_name, volume_type; files: file | `server/v1/routes/svUploadRouter.js:32` |
| Main LMS | PUT | `/api/v1/update-volume` | Bearer token | body: animated_volume, maternal_age, trimester, volume_fetal_presentation, volume_ga, volume_id, volume_name, volume_type | `server/v1/routes/svUploadRouter.js:33` |
| Main LMS | GET | `/api/v1/get-volumes` | Bearer token | — | `server/v1/routes/getVolumeDataRoute.js:4` |
| Main LMS | PATCH | `/api/v1/approve-volume/:status_approval/:volume_id` | Bearer token | path: status_approval, volume_id | `server/v1/routes/VolumeApprovalRoute.js:4` |
| Main LMS | GET | `/api/v1/get-cert/:curiculum_id` | Bearer token | path: curiculum_id | `server/v1/routes/getCertByCurRoute.js:4` |
| Main LMS | GET | `/api/v1/get-certdetails/:certification_id` | Bearer token | path: certification_id | `server/v1/routes/GetCertificationDetailsByIdRoute.js:4` |
| Main LMS | POST | `/api/v1/create-learning-module` | Bearer token | body: certificate_id, course_name, module_name, unit_name | `server/v1/routes/CreateLearningModuleRoute.js:4` |
| Main LMS | GET | `/api/v1/get-lmid/:certificate_id` | Bearer token | path: certificate_id | `server/v1/routes/GetLearningModuleByIdRoute.js:4` |
| Main LMS | PUT | `/api/v1/update-batch-data` | Bearer token | body: batch_id, new_batch_name, new_end_date, new_start_date | `server/v1/routes/updateBatchRouter.js:4` |
| Main LMS | POST | `/api/v1/mark-testscores` | Bearer token | body: diagnostic_interpretation, image_optimization, measurement, plane_identification, r_id | `server/v1/routes/calTestScoreRoute.js:4` |
| Main LMS | GET | `/api/v1/get-resource-lmandrt` | Bearer token | query: learning_module_id, r_type | `server/v1/routes/getResourceBylmandrtRoute.js:4` |
| Main LMS | GET | `/api/v1/instructor-ind` | Bearer token | query: people_id | `server/v1/routes/getInstructorDataAnalysisRoute.js:4` |
| Main LMS | PUT | `/api/v1/mark-testscores-re` | Bearer token | query: diagnostic_interpretation, image_optimization, measurement, plane_identification, r_id | `server/v1/routes/attemptTestRouter.js:4` |
| Main LMS | GET | `/api/v1/get-volumes-by-instructor` | Bearer token | — | `server/v1/routes/getVolumeByInstructorRoute.js:4` |
| Main LMS | GET | `/api/v1/volumes/:volume_id/download` | Bearer token | path: volume_id; query: file | `server/v1/routes/getVolumeByInstructorRoute.js:5` |
| Main LMS | GET | `/api/v1/volumes/:volume_id/recordings` | Bearer token | path: volume_id | `server/v1/routes/getVolumeByInstructorRoute.js:6` |
| Main LMS | GET | `/api/v1/volumes/:volume_id/recordings/:recording_id/download` | Bearer token | path: recording_id, volume_id; query: file, index | `server/v1/routes/getVolumeByInstructorRoute.js:7` |
| Main LMS | PUT | `/api/v1/convert-vol/:volume_id` | Bearer token | path: volume_id | `server/v1/routes/UpdateVolumeConRouter.js:5` |
| Main LMS | GET | `/api/v1/converted-volumes` | Bearer token | — | `server/v1/routes/getConvVolumeListRoute.js:4` |
| Main LMS | GET | `/api/v1/volume-placements/:volume_id` | Bearer token | path: volume_id; query: volume_id | `server/v1/routes/volumePlacementRoute.js:6` |
| Main LMS | GET | `/api/v1/volume-placements` | Bearer token | path: volume_id; query: volume_id | `server/v1/routes/volumePlacementRoute.js:7` |
| Main LMS | POST | `/api/v1/volume-placement` | Bearer token | body: volume_id; files: placed_file | `server/v1/routes/volumePlacementRoute.js:8` |
| Main LMS | GET | `/api/v1/recordings` | Bearer token | query: volume_id | `server/v1/routes/volumeRecordingRoute.js:14` |
| Main LMS | POST | `/api/v1/uploadvolumerecording` | Bearer token | body: recording_name, recording_type, volume_id; files: audio_file, images, manifest_file, recording_file | `server/v1/routes/volumeRecordingRoute.js:18` |
| Main LMS | POST | `/api/v1/associateVolume` | Bearer token | body: r_id, shadowrec_id, steprec_id, volume_id | `server/v1/routes/associateVolumeRouter.js:4` |
| Main LMS | POST | `/api/v1/course-mappings` | Bearer token | body: anatomy_type, batch_id, cluster_id, course_name, course_options, course_type, description, doctor_name, module_name, shadow_recording_id, step_recording_id, student_ids, trimester, volume_name | `server/v1/routes/courseMappingRoute.js:11` |
| Main LMS | GET | `/api/v1/course-mappings` | Bearer token | query: anatomy_type, course_type, module_name, trimester, volume_name | `server/v1/routes/courseMappingRoute.js:12` |
| Main LMS | GET | `/api/v1/course-mappings/with-recordings` | Bearer token | query: anatomy_type, course_type, module_name, trimester, volume_name | `server/v1/routes/courseMappingRoute.js:13` |
| Main LMS | POST | `/api/v1/course-mappings/:mapping_id/tags` | Bearer token | path: mapping_id; body: certificate_name, unit_name | `server/v1/routes/courseMappingRoute.js:14` |
| Main LMS | POST | `/api/v1/clusters/:cluster_id/recordings/prepare` | Bearer token | path: cluster_id; body: files, recording_name, recording_type, volume_id | `server/v1/routes/clusterRoute.js:23` |
| Main LMS | POST | `/api/v1/clusters/:cluster_id/recordings/complete` | Bearer token | path: cluster_id; body: uploadToken | `server/v1/routes/clusterRoute.js:24` |
| Main LMS | GET | `/api/v1/clusters` | Bearer token | — | `server/v1/routes/clusterRoute.js:34` |
| Main LMS | GET | `/api/v1/clusters/tutors` | Bearer token | — | `server/v1/routes/clusterRoute.js:35` |
| Main LMS | GET | `/api/v1/get-clusters` | Bearer token | — | `server/v1/routes/clusterRoute.js:36` |
| Main LMS | GET | `/api/v1/cluster` | Bearer token | — | `server/v1/routes/clusterRoute.js:37` |
| Main LMS | GET | `/api/v1/clusters/recording-counts` | Bearer token | path: cluster_id; query: cluster_id | `server/v1/routes/clusterRoute.js:40` |
| Main LMS | GET | `/api/v1/cluster-recording-counts` | Bearer token | path: cluster_id; query: cluster_id | `server/v1/routes/clusterRoute.js:41` |
| Main LMS | GET | `/api/v1/clusters/recordings` | Bearer token | path: cluster_id, recording_type; query: cluster_id, recording_type | `server/v1/routes/clusterRoute.js:42` |
| Main LMS | GET | `/api/v1/cluster-recordings` | Bearer token | path: cluster_id, recording_type; query: cluster_id, recording_type | `server/v1/routes/clusterRoute.js:43` |
| Main LMS | GET | `/api/v1/clusters/:cluster_id/recordings` | Bearer token | path: cluster_id, recording_type; query: cluster_id, recording_type | `server/v1/routes/clusterRoute.js:44` |
| Main LMS | GET | `/api/v1/clusters/:cluster_id/shadow-recordings` | Bearer token | path: cluster_id, recording_type; query: cluster_id, recording_type | `server/v1/routes/clusterRoute.js:45` |
| Main LMS | GET | `/api/v1/clusters/:cluster_id/step-recordings` | Bearer token | path: cluster_id, recording_type; query: cluster_id, recording_type | `server/v1/routes/clusterRoute.js:49` |
| Main LMS | GET | `/api/v1/clusters/:cluster_id/recording-counts` | Bearer token | path: cluster_id; query: cluster_id | `server/v1/routes/clusterRoute.js:53` |
| Main LMS | GET | `/api/v1/clusters/:cluster_id/recordings/:recording_id/download` | Bearer token | path: cluster_id, recording_id; query: file, index | `server/v1/routes/clusterRoute.js:54` |
| Main LMS | POST | `/api/v1/clusters/:cluster_id/volumes/:volume_id/transform` | Bearer token | path: cluster_id, volume_id | `server/v1/routes/clusterRoute.js:55` |
| Main LMS | POST | `/api/v1/clusters/:cluster_id/recordings` | Bearer token | path: cluster_id; body: cluster_id, recording_name, recording_type, volume_id; files: audio_file, audio_files, image_files, images, manifest, manifest_file, rec_files, recording_file, recording_files | `server/v1/routes/clusterRoute.js:70` |
| Main LMS | PUT | `/api/v1/clusters/:cluster_id/recordings/:recording_id` | Bearer token | path: cluster_id, recording_id; body: cluster_id, recording_id, recording_name, recording_type; files: audio_file, audio_files, image_files, images, manifest, manifest_file, rec_files, recording_file, recording_files | `server/v1/routes/clusterRoute.js:76` |
| Main LMS | POST | `/api/v1/clusters/:cluster_id/recordings/replace` | Bearer token | path: cluster_id, recording_id; body: cluster_id, recording_id, recording_name, recording_type; files: audio_file, audio_files, image_files, images, manifest, manifest_file, rec_files, recording_file, recording_files | `server/v1/routes/clusterRoute.js:81` |
| Main LMS | PUT | `/api/v1/clusters/:cluster_id/recordings/replace` | Bearer token | path: cluster_id, recording_id; body: cluster_id, recording_id, recording_name, recording_type; files: audio_file, audio_files, image_files, images, manifest, manifest_file, rec_files, recording_file, recording_files | `server/v1/routes/clusterRoute.js:86` |
| Main LMS | POST | `/api/v1/clusters/recordings/replace` | Bearer token | path: cluster_id, recording_id; body: cluster_id, recording_id, recording_name, recording_type; files: audio_file, audio_files, image_files, images, manifest, manifest_file, rec_files, recording_file, recording_files | `server/v1/routes/clusterRoute.js:91` |
| Main LMS | PUT | `/api/v1/clusters/recordings/replace` | Bearer token | path: cluster_id, recording_id; body: cluster_id, recording_id, recording_name, recording_type; files: audio_file, audio_files, image_files, images, manifest, manifest_file, rec_files, recording_file, recording_files | `server/v1/routes/clusterRoute.js:96` |
| Main LMS | GET | `/api/v1/admin/notifications` | Bearer token | — | `server/v1/routes/clusterRoute.js:102` |
| Main LMS | PATCH | `/api/v1/admin/notifications/read-all` | Bearer token | — | `server/v1/routes/clusterRoute.js:103` |
| Main LMS | PATCH | `/api/v1/admin/notifications/:notification_id/read` | Bearer token | path: notification_id | `server/v1/routes/clusterRoute.js:104` |
| Main LMS | GET | `/api/v1/clusters/:cluster_id` | Bearer token | path: cluster_id | `server/v1/routes/clusterRoute.js:107` |
| Main LMS | GET | `/api/v1/cluster/:cluster_id` | Bearer token | path: cluster_id | `server/v1/routes/clusterRoute.js:108` |
| Main LMS | POST | `/api/v1/clusters` | Bearer token | body: cluster_id, cluster_name, fetal_presentation, measurements, planes, selected_volume_ids, tutor_emails, volume_id, volume_ids | `server/v1/routes/clusterRoute.js:109` |
| Main LMS | POST | `/api/v1/cluster` | Bearer token | body: cluster_id, cluster_name, fetal_presentation, measurements, planes, selected_volume_ids, tutor_emails, volume_id, volume_ids | `server/v1/routes/clusterRoute.js:110` |
| Main LMS | POST | `/api/v1/create-cluster` | Bearer token | body: cluster_id, cluster_name, fetal_presentation, measurements, planes, selected_volume_ids, tutor_emails, volume_id, volume_ids | `server/v1/routes/clusterRoute.js:111` |
| Main LMS | POST | `/api/v1/add-cluster` | Bearer token | body: cluster_id, cluster_name, fetal_presentation, measurements, planes, selected_volume_ids, tutor_emails, volume_id, volume_ids | `server/v1/routes/clusterRoute.js:112` |
| Main LMS | PUT | `/api/v1/clusters/:cluster_id` | Bearer token | path: cluster_id; body: cluster_name, fetal_presentation, measurements, planes, selected_volume_ids, tutor_emails, volume_id, volume_ids | `server/v1/routes/clusterRoute.js:113` |
| Main LMS | PUT | `/api/v1/cluster/:cluster_id` | Bearer token | path: cluster_id; body: cluster_name, fetal_presentation, measurements, planes, selected_volume_ids, tutor_emails, volume_id, volume_ids | `server/v1/routes/clusterRoute.js:114` |
| Main LMS | DELETE | `/api/v1/clusters/:cluster_id` | Bearer token | path: cluster_id | `server/v1/routes/clusterRoute.js:115` |
| Main LMS | DELETE | `/api/v1/cluster/:cluster_id` | Bearer token | path: cluster_id | `server/v1/routes/clusterRoute.js:116` |
| Main LMS | GET | `/api/v1/courses` | Bearer token | query: view | `server/v1/routes/contentAccessRoute.js:6` |
| Main LMS | POST | `/api/v1/courses` | Bearer token | body: courseKind, curriculumId, name | `server/v1/routes/contentAccessRoute.js:7` |
| Main LMS | PATCH | `/api/v1/courses/:courseId` | Bearer token | path: courseId; body: curriculumId, name | `server/v1/routes/contentAccessRoute.js:8` |
| Main LMS | POST | `/api/v1/courses/:courseId/publish` | Bearer token | path: courseId | `server/v1/routes/contentAccessRoute.js:9` |
| Main LMS | POST | `/api/v1/courses/:courseId/archive` | Bearer token | path: courseId | `server/v1/routes/contentAccessRoute.js:10` |
| Main LMS | POST | `/api/v1/courses/:courseId/draft` | Bearer token | path: courseId | `server/v1/routes/contentAccessRoute.js:11` |
| Main LMS | PUT | `/api/v1/courses/:courseId/institution-access` | Bearer token | path: courseId; body: institutionIds, mode | `server/v1/routes/contentAccessRoute.js:12` |
| Main LMS | PUT | `/api/v1/courses/:courseId/assignments` | Bearer token | path: courseId; body: assignedTraineeIds, batchIds, excludedTraineeIds | `server/v1/routes/contentAccessRoute.js:13` |
| Main LMS | GET | `/api/v1/courses/:courseId/assignments` | Bearer token | path: courseId | `server/v1/routes/contentAccessRoute.js:14` |
| Main LMS | GET | `/api/v1/courses/:courseId/effective-access` | Bearer token | path: courseId; query: institutionId | `server/v1/routes/contentAccessRoute.js:15` |
| Main LMS | GET | `/api/v1/me/courses` | Bearer token | — | `server/v1/routes/contentAccessRoute.js:16` |
| Main LMS | GET | `/api/v1/migration-review` | Bearer token | — | `server/v1/routes/contentAccessRoute.js:17` |
| Main LMS | PUT | `/api/v1/migration-review/courses/:courseId` | Bearer token | path: courseId; body: courseKind, institutionId | `server/v1/routes/contentAccessRoute.js:18` |
| Main LMS | PUT | `/api/v1/migration-review/volumes/:volumeId` | Bearer token | path: volumeId; body: institutionId, ownerScope | `server/v1/routes/contentAccessRoute.js:19` |
| Main LMS | POST | `/api/v1/migration-review/course-mappings/:mappingId` | Bearer token | path: mappingId; body: courseKind | `server/v1/routes/contentAccessRoute.js:20` |
| Main LMS | GET | `/api/v1/mr/workspace` | Bearer token | — | `server/v1/routes/mrContentRoute.js:6` |
| Main LMS | GET | `/api/v1/mr/courses` | Bearer token | — | `server/v1/routes/mrContentRoute.js:7` |
| Main LMS | GET | `/api/v1/mr/courses/:courseId/package` | Bearer token | path: courseId | `server/v1/routes/mrContentRoute.js:8` |
| Main LMS | PUT | `/api/v1/recordings/:recordingId/validation` | Bearer token | path: recordingId; body: state | `server/v1/routes/mrContentRoute.js:9` |
| Main LMS | POST | `/api/v1/courses/:courseId/content` | Bearer token | path: courseId; body: resourceId, shadowRecordingId, stepRecordingId, volumeId | `server/v1/routes/mrContentRoute.js:10` |
| Main LMS | GET | `/api/v1/institutions` | Bearer token | — | `server/v1/routes/institutionRoute.js:6` |
| Main LMS | POST | `/api/v1/institutions` | Bearer token | body: center_address, center_email, center_name, center_phone, status | `server/v1/routes/institutionRoute.js:7` |
| Main LMS | POST | `/api/v1/institutions/:institutionId/admins` | Bearer token | path: institutionId; body: user_contact_num, user_email, user_name | `server/v1/routes/institutionRoute.js:8` |
| Main LMS | GET | `/api/v1/super-admins` | Bearer token | — | `server/v1/routes/superAdminRoute.js:5` |
| Main LMS | POST | `/api/v1/super-admins` | Bearer token | body: user_contact_num, user_email, user_name | `server/v1/routes/superAdminRoute.js:6` |
| Main LMS | GET | `/api/v1/superadmin/stats` | Bearer token | — | `server/v1/routes/superAdminRoute.js:7` |
| Main LMS | GET | `/api/v1/superadmin-stats` | Bearer token | — | `server/v1/routes/superAdminRoute.js:8` |
| Main LMS | GET | `/api/v1/super-admin/statistics` | Bearer token | — | `server/v1/routes/superAdminRoute.js:11` |
| Main LMS | GET | `/api/v1/superadmin/statistics` | Bearer token | — | `server/v1/routes/superAdminRoute.js:12` |
| Main LMS | GET | `/api/v1/super-admin/activity-summary` | Bearer token | — | `server/v1/routes/superAdminRoute.js:14` |
| Main LMS | GET | `/api/v1/superadmin/activity-summary` | Bearer token | — | `server/v1/routes/superAdminRoute.js:15` |
| Main LMS | GET | `/api/v1/super-admin/recent-activities` | Bearer token | query: limit, module, page, role, status | `server/v1/routes/superAdminRoute.js:17` |
| Main LMS | GET | `/api/v1/superadmin/recent-activities` | Bearer token | query: limit, module, page, role, status | `server/v1/routes/superAdminRoute.js:18` |
| Main LMS | GET | `/api/v1/super-admin/system-health` | Bearer token | — | `server/v1/routes/superAdminRoute.js:20` |
| Main LMS | GET | `/api/v1/superadmin/system-health` | Bearer token | — | `server/v1/routes/superAdminRoute.js:21` |
| Main LMS | GET | `/api/v1/super-admin/system-health-history` | Bearer token | query: range | `server/v1/routes/superAdminRoute.js:24` |
| Main LMS | GET | `/api/v1/superadmin/system-health-history` | Bearer token | query: range | `server/v1/routes/superAdminRoute.js:25` |
| Main LMS | GET | `/api/v1/super-admin/security-alerts` | Bearer token | — | `server/v1/routes/superAdminRoute.js:28` |
| Main LMS | GET | `/api/v1/superadmin/security-alerts` | Bearer token | — | `server/v1/routes/superAdminRoute.js:29` |
| Main LMS | POST | `/api/v1/super-admin/security-alerts/:id/action` | Bearer token | path: id; body: action, notes | `server/v1/routes/superAdminRoute.js:30` |
| Main LMS | POST | `/api/v1/superadmin/security-alerts/:id/action` | Bearer token | path: id; body: action, notes | `server/v1/routes/superAdminRoute.js:31` |
| Main LMS | GET | `/api/v1/super-admin/institution-rankings` | Bearer token | — | `server/v1/routes/superAdminRoute.js:34` |
| Main LMS | GET | `/api/v1/superadmin/institution-rankings` | Bearer token | — | `server/v1/routes/superAdminRoute.js:35` |
| Main LMS | GET | `/api/v1/super-admin/system-maintenance` | Bearer token | — | `server/v1/routes/superAdminRoute.js:38` |
| Main LMS | GET | `/api/v1/superadmin/system-maintenance` | Bearer token | — | `server/v1/routes/superAdminRoute.js:39` |
| Main LMS | GET | `/api/v1/super-admin/export-report` | Bearer token | query: format | `server/v1/routes/superAdminRoute.js:42` |
| Main LMS | GET | `/api/v1/superadmin/export-report` | Bearer token | query: format | `server/v1/routes/superAdminRoute.js:43` |
| Main LMS | POST | `/api/v1/activity-logs/track` | Optional decoded token | query: isVR, isVr, isvr; body: action, isVR, isVr, isvr, metadata, module, role, status, targetId, targetType, userId | `server/v1/routes/activityTrackerRoute.js:38` |
| Main LMS | GET | `/api/v1/activity-logs/statistics` | No shared bearer middleware | — | `server/v1/routes/activityTrackerRoute.js:39` |
| Main LMS | GET | `/api/v1/activity-logs/recent` | No shared bearer middleware | query: limit, module, page, role, status | `server/v1/routes/activityTrackerRoute.js:40` |
| Main LMS | GET | `/api/v1/activity-logs/summary` | No shared bearer middleware | — | `server/v1/routes/activityTrackerRoute.js:41` |
| Main LMS | GET | `/api/v1/shadow-recordings` | Bearer token | query: volume_id | `server/v1/routes/GetShadowRecordingRoute.js:4` |
| Main LMS | GET | `/api/v1/shadow-recording-counts` | Bearer token | — | `server/v1/routes/GetShadowRecordingRoute.js:5` |
| Main LMS | GET | `/api/v1/volume-recording-counts` | Bearer token | — | `server/v1/routes/GetShadowRecordingRoute.js:6` |
| Main LMS | GET | `/api/v1/get-assovol` | Bearer token | query: r_id | `server/v1/routes/getAssoVolumeRoute.js:4` |
| Main LMS | POST | `/api/v1/create-scan-center` | Bearer token | body: center_address, center_email, center_name, center_phone, status | `server/v1/routes/createScanCentersRoute.js:5` |
| Main LMS | PUT | `/api/v1/update-scan-center` | Bearer token | body: admin_user_email, center_address, center_email, center_id, center_name, center_phone, status | `server/v1/routes/createScanCentersRoute.js:6` |
| Main LMS | GET | `/api/v1/get-scan-centers` | Bearer token | — | `server/v1/routes/getScanCenterRoute.js:4` |
| Main LMS | POST | `/api/v1/mind-spark-options` | Bearer token | body: correct_opt, r_id, status, user_opt | `server/v1/routes/mindSparkRoute.js:4` |
| Main LMS | POST | `/api/v1/mind-spark-questions` | Bearer token | body: mindsparkNo, mindspark_no, questions, resource_id | `server/v1/routes/questionsRoute.js:18` |
| Main LMS | POST | `/api/v1/mind-spark-question-assets` | Bearer token | files: image | `server/v1/routes/questionsRoute.js:19` |
| Main LMS | GET | `/api/v1/mind-spark-questions` | Bearer token | query: include_inactive, mindspark_no, resource_id | `server/v1/routes/questionsRoute.js:20` |
| Main LMS | GET | `/api/v1/mind-spark-attempt-details` | Bearer token | query: resource_id, session_id | `server/v1/routes/questionsRoute.js:21` |
| Main LMS | PUT | `/api/v1/mind-spark-questions/:question_id` | Bearer token | path: question_id; body: answer, assets, correctAnswer, correct_answer, feedbackCorrect, feedbackWrong, feedback_correct, feedback_wrong, isActive, is_active, metadata, mindsparkNo, mindspark_no, options, options_available, prompt, question, questionNo, questionType, question_no, question_query, question_type | `server/v1/routes/questionsRoute.js:22` |
| Main LMS | DELETE | `/api/v1/mind-spark-questions/:question_id` | Bearer token | path: question_id | `server/v1/routes/questionsRoute.js:23` |
| Main LMS | POST | `/api/v1/create-question` | Bearer token | body: mindsparkNo, mindspark_no, questions, resource_id | `server/v1/routes/questionsRoute.js:25` |
| Main LMS | POST | `/api/v1/submit-ii` | Bearer token | body: caliperPlacementInterpretation, correctLabelCount, interpretation, isCorrect, optionChosen, partial, questionNo, questionType, resource_id, session_id, unusedLabelCount, value, wrongLabelCount; files: userImage | `server/v1/routes/iivrRoutes.js:6` |
| Main LMS | POST | `/api/v1/start-ii-prac` | Bearer token | body: resource_id | `server/v1/routes/iivrStartTestRoute.js:4` |
| Main LMS | PUT | `/api/v1/end-ii-prac` | Bearer token | body: test_id | `server/v1/routes/iivrEndTestRoute.js:4` |
| Main LMS | GET | `/api/v1/practice-i-ii` | Bearer token | query: resource_id | `server/v1/routes/practiceRoute.js:4` |
| Main LMS | POST | `/api/v1/practice-i-ii` | Bearer token | body: practice_id, practice_number, practiceresults, resource_id | `server/v1/routes/practiceRoute.js:5` |
| Main LMS | POST | `/api/v1/submit-prac-test` | Bearer token | body: payload, resource_id, sessionNumber, sessionType, session_id; files: expertImage_1, expertImage_2, expertImages_1, expertImages_2, userImage_1, userImage_2, userImages_1, userImages_2 | `server/v1/routes/pracTestRoute.js:23` |
| Main LMS | GET | `/api/v1/prac-test-attempt-details/:resource_id` | Bearer token | path: resource_id | `server/v1/routes/pracTestRoute.js:38` |
| Main LMS | POST | `/api/v1/submit-msob` | Bearer token | body: resourceId, resourceType, sessionId | `server/v1/routes/lrobRoute.js:16` |
| Main LMS | GET | `/api/v1/instructor-as-per-batch` | Bearer token | query: people_id | `server/v1/routes/getInstructorAsPerBatch.js:4` |
| Main LMS | GET | `/api/v1/get-submissions` | Bearer token | query: resource_id | `server/v1/routes/getSubmissionsRoute.js:5` |
| Main LMS | POST | `/api/v1/queries` | Bearer token | body: instructor_id, message, subject | `server/v1/routes/queriesRoute.js:5` |
| Main LMS | GET | `/api/v1/queries` | Bearer token | query: limit, page | `server/v1/routes/queriesRoute.js:6` |
| Main LMS | PUT | `/api/v1/queries/:query_id/status` | Bearer token | path: query_id; body: status | `server/v1/routes/queriesRoute.js:7` |
| Main LMS | DELETE | `/api/v1/queries/:query_id` | Bearer token | path: query_id | `server/v1/routes/queriesRoute.js:8` |
| Main LMS | GET | `/api/v1/interactions-attempt-stats` | Bearer token | — | `server/v1/routes/InteractionsAttemptStats.js:5` |
| Main LMS | GET | `/api/v1/activity-last-scores` | Bearer token | — | `server/v1/routes/activityLastScoresRoute.js:5` |
| Main LMS | GET | `/api/v1/skill-competency` | Bearer token | — | `server/v1/routes/skillCompetencyRoute.js:6` |
| Main LMS | GET | `/api/v1/performance-metrics` | Bearer token | — | `server/v1/routes/performanceMetricsRoute.js:6` |
| Main LMS | POST | `/api/v1/reatt-data` | Bearer token | body: certificate_id, course_id, max_reattempt_count, resource_id, resource_type, unit_name, uploaded_by | `server/v1/routes/reattRoute.js:9` |
| Main LMS | GET | `/api/v1/reatt-data` | Bearer token | query: field | `server/v1/routes/reattRoute.js:10` |
| Main LMS | GET | `/api/v1/challenges/questions` | Bearer token | query: all, challenge_name, challenge_number, module_name, resource_id | `server/v1/routes/challengeRoute.js:10` |
| Main LMS | POST | `/api/v1/challenges/submit` | Bearer token | body: choose_option, isCorrect, question_number, resource_id, session_id | `server/v1/routes/challengeRoute.js:11` |
| Main LMS | GET | `/api/v1/challenges/attempt-details` | Bearer token | query: resource_id, session_id | `server/v1/routes/challengeRoute.js:12` |
| Main LMS | PUT | `/api/v1/ufc-tests/:resourceId` | Bearer token | path: resourceId; body: challenge_1_score, challenge_2_score, challenge_3_score, field, overall_score | `server/v1/routes/ufcTestRoute.js:5` |
| Main LMS | GET | `/api/v1/ufc-tests/:resourceId` | Bearer token | path: resourceId | `server/v1/routes/ufcTestRoute.js:6` |
| Medica companion | GET | `/test` | Bearer token | — | `Medica/v1/app.js:100` |
| Medica companion | POST | `/api/v1/login` | No shared bearer middleware | body: user_mail, user_password | `Medica/v1/routes/Auth.js:5` |
| Medica companion | POST | `/api/v1/forgot-password` | No shared bearer middleware | body: reset_password_mail | `Medica/v1/routes/forgotpRoute.js:5` |
| Medica companion | POST | `/api/v1/token` | No shared bearer middleware | body: token | `Medica/v1/routes/refreshTokenRouter.js:5` |
| Medica companion | GET | `/api/v1/ivs-ind` | No shared bearer middleware | — | `Medica/v1/routes/individualIvsRoute.js:6` |
| Medica companion | POST | `/api/v1/send` | No shared bearer middleware | body: link, message, receiverId, senderId | `Medica/v1/routes/notificationRoutes.js:4` |
| Medica companion | POST | `/api/v1/tokenn` | No shared bearer middleware | body: attributes, capabilities, duration, stageArn, userId | `Medica/v1/routes/tokenIvsRoute.js:4` |
| Medica companion | POST | `/api/v1/get-active-people-room` | No shared bearer middleware | body: roomId | `Medica/v1/routes/activePeopleRoomRoute.js:4` |
| Medica companion | POST | `/api/v1/user-completion` | Bearer token | body: course_id, isCompleted, module_id, user_id | `Medica/v1/routes/progressRoute.js:4` |
| Medica companion | GET | `/api/v1/get-vr-data/:data_check` | Bearer token | path: data_check | `Medica/v1/routes/getVrDataRoute.js:4` |
| Medica companion | DELETE | `/api/v1/delete-batch/:batch_id` | Bearer token | path: batch_id | `Medica/v1/routes/deleteBatchRoute.js:4` |
| Medica companion | GET | `/api/v1/profile` | Bearer token | — | `Medica/v1/routes/profileRoute.js:5` |
| Medica companion | GET | `/api/v1/get-trainees` | Bearer token | query: limit, page | `Medica/v1/routes/getTraineesRoute.js:5` |
| Medica companion | PATCH | `/api/v1/disable-trainee/:user_mail/:status` | Bearer token | path: status, user_mail | `Medica/v1/routes/disableTraineeRoute.js:5` |
| Medica companion | POST | `/api/v1/create-batch` | Bearer token | body: batch_end_date, batch_name, batch_start_date, course_data, curiculum_name | `Medica/v1/routes/createBatchRoute.js:5` |
| Medica companion | GET | `/api/v1/get-batches` | Bearer token | query: limit, page | `Medica/v1/routes/getBatchesRoute.js:4` |
| Medica companion | POST | `/api/v1/associate-batch` | Bearer token | body: batch_id, user_id | `Medica/v1/routes/associateBatchRoute.js:4` |
| Medica companion | GET | `/api/v1/batch-filter` | Bearer token | query: batch_name, instructor_name | `Medica/v1/routes/filterBatchRoute.js:4` |
| Medica companion | GET | `/api/v1/get-instructors` | Bearer token | query: limit, page | `Medica/v1/routes/getInstructorRoute.js:4` |
| Medica companion | GET | `/api/v1/get-dashboard-data` | Bearer token | — | `Medica/v1/routes/dashboardRoute.js:4` |
| Medica companion | DELETE | `/api/v1/delete-cur/:curiculum_id` | Bearer token | path: curiculum_id | `Medica/v1/routes/deleteCuriculumRoute.js:4` |
| Medica companion | POST | `/api/v1/create-trainee` | Bearer token | body: description, status, user_batch, user_contact_num, user_dob, user_email, user_gender, user_name, user_password, user_role; files: file | `Medica/v1/routes/createtraineeRoute.js:6` |
| Medica companion | DELETE | `/api/v1/delete-trainee/:user_mail` | Bearer token | path: user_mail | `Medica/v1/routes/deleteTraineeRoute.js:4` |
| Medica companion | DELETE | `/api/v1/delete-ins/:user_mail` | Bearer token | path: user_mail | `Medica/v1/routes/deleteInstructorRoute.js:4` |
| Medica companion | POST | `/api/v1/create-curiculum` | Bearer token | body: curiculum_name | `Medica/v1/routes/curiculamRoute.js:4` |
| Medica companion | GET | `/api/v1/get-curiculum` | Bearer token | — | `Medica/v1/routes/getCuriculumRoute.js:4` |
| Medica companion | POST | `/api/v1/create-course` | Bearer token | body: course_name, curiculum_id | `Medica/v1/routes/createCourseRoute.js:4` |
| Medica companion | GET | `/api/v1/get-courses` | Bearer token | — | `Medica/v1/routes/GetCourseRoute.js:4` |
| Medica companion | GET | `/api/v1/get-cours-cur/:curiculum_id` | Bearer token | path: curiculum_id | `Medica/v1/routes/getCoursesByCurRoute.js:4` |
| Medica companion | DELETE | `/api/v1/delete-course/:course_id` | Bearer token | path: course_id | `Medica/v1/routes/deleteCourseRoute.js:4` |
| Medica companion | GET | `/api/v1/get-admins` | Bearer token | — | `Medica/v1/routes/getAdminsRoute.js:4` |
| Medica companion | POST | `/api/v1/tag-course` | Bearer token | body: course_id, user_id | `Medica/v1/routes/TagCourseRoute.js:4` |
| Medica companion | GET | `/api/v1/get-gender-ratio` | Bearer token | — | `Medica/v1/routes/getGendersRoutes.js:5` |
| Medica companion | POST | `/api/v1/request-course` | Bearer token | body: course_id | `Medica/v1/routes/RequestCourseRoute.js:4` |
| Medica companion | POST | `/api/v1/create-module` | Bearer token | body: chapter_name, course_id | `Medica/v1/routes/createModuleRoute.js:4` |
| Medica companion | GET | `/api/v1/get-module` | Bearer token | query: chapter_id | `Medica/v1/routes/getModuleRoute.js:4` |
| Medica companion | POST | `/api/v1/create-new-module` | Bearer token | body: chapter_id, module_name | `Medica/v1/routes/newModuleRoute.js:4` |
| Medica companion | POST | `/api/v1/sub-module` | Bearer token | body: module_id, submod_name | `Medica/v1/routes/subModuleRoute.js:4` |
| Medica companion | GET | `/api/v1/resource-completion` | Bearer token | query: is_completed, r_id | `Medica/v1/routes/moduleCompleteUserRoute.js:4` |
| Medica companion | GET | `/api/v1/get-chapter` | Bearer token | query: course_id | `Medica/v1/routes/getChapterRouter.js:4` |
| Medica companion | POST | `/api/v1/create-resource` | Bearer token | body: module_id, resource_name | `Medica/v1/routes/createResourceRoute.js:4` |
| Medica companion | GET | `/api/v1/get-resources` | Bearer token | query: module_id | `Medica/v1/routes/getResourcesRoute.js:4` |
| Medica companion | POST | `/api/v1/resources-mId` | Bearer token | body: module_id | `Medica/v1/routes/getResourcesByModuleIdsRoute.js:4` |
| Medica companion | GET | `/api/v1/user-stats` | Bearer token | — | `Medica/v1/routes/UserStatusRoute.js:4` |
| Medica companion | POST | `/api/v1/create-targeted-learning` | Bearer token | body: chapter_id, course_id, curiculum_id, end_date, module_id, resources_id, start_date, tar_name, trainee_id | `Medica/v1/routes/CreateTargetedLearningRoute.js:4` |
| Medica companion | GET | `/api/v1/tllist` | Bearer token | — | `Medica/v1/routes/getTargetedLearningRoute.js:4` |
| Medica companion | DELETE | `/api/v1/tl-delete/:targeted_learning_id` | Bearer token | path: targeted_learning_id | `Medica/v1/routes/deleteTargetedLearningRoute.js:4` |
| Medica companion | GET | `/api/v1/tllist-ind` | Bearer token | — | `Medica/v1/routes/getIndividualTLRoute.js:4` |
| Medica companion | GET | `/api/v1/trainee/:people_id` | Bearer token | path: people_id | `Medica/v1/routes/induuidRoute.js:4` |
| Recording upload service | GET | `/health` | No shared bearer middleware | — | `server/v1/recording-upload-server.js:14` |
| Recording upload service | GET | `/upload-health` | No shared bearer middleware | — | `server/v1/recording-upload-server.js:14` |
| Recording upload service | POST | `/api/v1/recordings/new-upload` | Bearer token | body: recording_name, recording_type, volume_id; files: recording_file, audio_file, images, manifest_file | `server/v1/routes/singleRecordingUpload.js:88` |
| Recording upload service | POST | `/api/v1/clusters/:cluster_id/recordings` | Bearer token | path: cluster_id; body: recording_name, recording_type, volume_id; files: recording_file, audio_file, images, manifest_file | `server/v1/routes/singleRecordingUpload.js:90` |
