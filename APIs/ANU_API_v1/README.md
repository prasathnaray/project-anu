# ANU API v1 Bruno collection

Open this directory in Bruno. Select the `Local` environment, set each service URL to the server you use, and put a current JWT in `accessToken` for protected requests.

The collection contains 277 request definitions: 224 main LMS, 49 Medica companion, and 4 recording upload service requests.
See [ENDPOINTS.md](ENDPOINTS.md) for the complete method and path list with access mode, observed fields, and source file.
The main LMS and Medica companion expose separate implementations of some paths. The recording upload process serves its own routes, so configure its URL independently.

Request bodies list field names observed in handlers. They are starting templates, not validated example payloads; fill in real values and remove fields that do not apply. Empty file entries require selecting files in Bruno. Query and path placeholders also require values before sending.
The refresh token route uses a cookie established by login. Public routes have no bearer token. The optional activity tracking route includes a bearer token when one is configured.

The generated collection only includes mounted routes. `server/v1/routes/GetPracticeResults.js` has an unmounted route and is excluded.

Regenerate after route changes with:

```powershell
node docs/extract-api-reference.cjs
node tools/build-anu-bruno.cjs
```

Source for request paths, methods, observed fields, and access modes: `docs/ANU_API_INVENTORY.json`. The two recording upload routes are mounted in `server/v1/recording-upload-server.js`.
