# UFC test scores API

Apply `migrations/20261209_create_ufc_test_scores.sql` before using these endpoints. Both endpoints require the existing bearer token authentication. Scores are stored separately for each signed-in user and UFC resource.

## Save scores

`PUT /api/v1/ufc-tests/{resourceId}` creates or replaces the four scores for an existing UFC resource. `resourceId` must be a UUID. All four fields are required JSON numbers greater than or equal to zero. The caller supplies `overall_score`; the API does not calculate it.

```json
{
  "challenge_1_score": 8,
  "challenge_2_score": 7.5,
  "challenge_3_score": 9,
  "overall_score": 8.2
}
```

Returns `200` with `resource_id`, the four scores, and `updated_at`. Returns `400` for invalid input, `404` if the resource is not part of UFC, and `500` for a database failure.

## Read scores

`GET /api/v1/ufc-tests/{resourceId}` returns the signed-in user's saved scores with `200`, `400` for an invalid UUID, or `404` when no scores exist for that user and resource.
