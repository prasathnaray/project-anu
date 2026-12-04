# Cluster tutor access

Institution admins can include `tutor_emails: ["tutor@example.com"]` when creating or updating a cluster. The server accepts only role 102 users in the admin's center. An empty array removes all tutor assignments. `GET /api/v1/clusters/tutors` lists eligible tutors for the authenticated institution admin.

Assigned tutors can list and view their center's assigned clusters and their recordings. They cannot create, edit, delete, or replace clusters or existing recordings. `POST /api/v1/clusters/:cluster_id/recordings/prepare` and `/complete` add a new recording linked to the cluster and save the tutor in `created_by`.

`POST /api/v1/clusters/:cluster_id/volumes/:volume_id/transform` is available only to an assigned tutor for a linked volume in the same center. It copies the volume metadata and input reference to a new volume ID, links the copy to the cluster, stores the source volume and tutor in `cluster_volume_transforms`, and starts conversion for the copy. The source volume and its conversion remain intact. The response data contains the new `volume_id`, `source_volume_id`, and conversion `status`. A `FAILED` status means the copy was saved but conversion could not start.

Cluster responses include `tutor_emails`. Each transformed volume in `volumes` includes `transformed_from`, `transformed_by`, and `transformed_at`. Cluster recording responses include `created_by`, `creator_name`, and `created_at` so admins can see tutor activity beside existing recordings.

Apply `migrations/20261204_cluster_tutor_work.sql` in environments that manage schema changes through migrations. The model's table setup also creates these tables for existing deployments.
