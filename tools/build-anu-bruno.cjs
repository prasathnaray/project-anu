// Rebuild the ANU Bruno collection from the route inventory.
// Run `node docs/extract-api-reference.cjs` before this script.
const fs = require('fs');
const path = require('path');
const yaml = require('../client/node_modules/js-yaml');

const root = path.resolve(__dirname, '..');
const inventory = require('../docs/ANU_API_INVENTORY.json');
const output = path.join(root, 'APIs', 'ANU_API_v1');

const extra = [
  {
    service: 'Recording upload service', method: 'GET',
    endpoint: '/health', auth: 'No shared bearer middleware',
    routeFile: 'server/v1/recording-upload-server.js', routeLine: 14,
    body: [], query: [], params: [], headers: [], files: [], upload: [], status: [200]
  },
  {
    service: 'Recording upload service', method: 'GET',
    endpoint: '/upload-health', auth: 'No shared bearer middleware',
    routeFile: 'server/v1/recording-upload-server.js', routeLine: 14,
    body: [], query: [], params: [], headers: [], files: [], upload: [], status: [200]
  },
  {
    service: 'Recording upload service', method: 'POST',
    endpoint: '/api/v1/recordings/new-upload', auth: 'Bearer token',
    routeFile: 'server/v1/routes/singleRecordingUpload.js', routeLine: 88,
    body: ['recording_name', 'recording_type', 'volume_id'], query: [], params: [], headers: [],
    files: [], upload: ['recording_file', 'audio_file', 'images', 'manifest_file'], status: []
  },
  {
    service: 'Recording upload service', method: 'POST',
    endpoint: '/api/v1/clusters/:cluster_id/recordings', auth: 'Bearer token',
    routeFile: 'server/v1/routes/singleRecordingUpload.js', routeLine: 90,
    body: ['recording_name', 'recording_type', 'volume_id'], query: [], params: ['cluster_id'], headers: [],
    files: [], upload: ['recording_file', 'audio_file', 'images', 'manifest_file'], status: []
  }
];
const entries = [...inventory.endpoints, ...extra];
const folderFor = (e) => {
  const f = path.basename(e.routeFile, '.js').toLowerCase();
  const p = e.endpoint.toLowerCase();
  if (e.service === 'Recording upload service') return 'Recording upload service';
  if (/auth|forgot|verification|refresh|sessionroute/.test(f) || p === '/test') return 'Authentication and sessions';
  if (/stream|ivs|peopleroom/.test(f)) return 'Streaming and VR';
  if (/superadmin|institution|scancenter/.test(f)) return 'Institutions and administration';
  if (/trainee|instructor|admins|induuid/.test(f)) return 'Users and instructors';
  if (/batch/.test(f)) return 'Batches';
  if (/contentaccess|mrcontent/.test(f)) return 'Content access and headset packages';
  if (/cluster/.test(f)) return 'Volume clusters';
  if (/coursemapping/.test(f)) return 'Volume course mapping';
  if (/volume|svupload|shadowrecording/.test(f)) return 'Volumes and recordings';
  if (/iivr|practice|practest|submissions/.test(f)) return 'Image interpretation and practice';
  if (/mindspark|questions|lrob|challenge|ufctest/.test(f)) return 'Questions challenges and tests';
  if (/targeted/.test(f)) return 'Targeted learning';
  if (/progress|stats|status|dashboard|analysis|metric|score|competency|activity|interaction|reatt/.test(f)) return 'Progress and analytics';
  if (/queries|notification/.test(f)) return 'Queries and notifications';
  if (/curricul|course|module|chapter|resource|cert/.test(f)) return 'Curriculum courses and resources';
  return 'Other routes';
};

function writeYaml(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, yaml.dump(data, { lineWidth: 110, noRefs: true, quotingType: '"' }), 'utf8');
}
function safeName(value) {
  return value.replace(/[<>:"/\\|?*]/g, '_').replace(/\s+/g, ' ').trim().slice(0, 115);
}
function unique(items) { return [...new Set(items.filter(Boolean))]; }
function bodyFor(e) {
  if (['GET', 'HEAD'].includes(e.method)) return undefined;
  const fields = unique(e.body || []).filter(x => !['body', 'query', 'params', 'headers', 'files'].includes(x));
  const uploads = unique(e.upload || []).map(x => x.replace(/\[\]$/, ''));
  if (uploads.length) {
    return {
      type: 'multipart-form',
      data: [
        ...fields.filter(x => !uploads.includes(x)).map(name => ({ name, type: 'text', value: '' })),
        ...uploads.map(name => ({ name, type: 'file', value: [] }))
      ]
    };
  }
  if (fields.length) return { type: 'json', data: JSON.stringify(Object.fromEntries(fields.map(x => [x, ''])), null, 2) };
  return undefined;
}
function requestFor(e, seq) {
  const base = e.service === 'Medica companion' ? 'medicaBaseUrl'
    : e.service === 'Recording upload service' ? 'recordingUploadBaseUrl' : 'baseUrl';
  const route = e.endpoint.replace(/:([A-Za-z_]\w*)/g, '{{$1}}');
  const http = { method: e.method, url: `{{${base}}}${route}` };
  const query = unique(e.query || []).filter(x => !['query', 'params', 'body'].includes(x));
  if (query.length) http.params = query.map(name => ({ name, value: '', type: 'query' }));
  const body = bodyFor(e);
  if (body) http.body = body;
  if (e.auth === 'Bearer token' || e.auth === 'Optional decoded token') {
    http.auth = { type: 'bearer', token: '{{accessToken}}' };
  }
  return { info: { name: `${e.method} ${e.endpoint}`, type: 'http', seq }, http };
}

fs.mkdirSync(output, { recursive: true });
writeYaml(path.join(output, 'opencollection.yml'), {
  opencollection: '1.0.0', info: { name: 'ANU API v1' },
  extensions: { bruno: { ignore: ['node_modules', '.git'] } }
});
writeYaml(path.join(output, 'environments', 'Local.yml'), {
  name: 'Local', variables: [
    { name: 'baseUrl', value: 'http://localhost:4004' },
    { name: 'medicaBaseUrl', value: 'http://localhost:4004' },
    { name: 'recordingUploadBaseUrl', value: 'http://localhost:4004' },
    { name: 'accessToken', value: '' }
  ]
});

const used = new Set();
const counts = {};
for (const [index, e] of entries.entries()) {
  const serviceFolder = e.service === 'Main LMS' ? 'Main LMS'
    : e.service === 'Medica companion' ? 'Medica companion' : 'Recording upload service';
  const folder = e.service === 'Recording upload service' ? serviceFolder
    : path.join(serviceFolder, folderFor(e));
  const name = safeName(`${e.method} ${e.endpoint}`);
  let target = path.join(output, folder, `${name}.yml`);
  let suffix = 2;
  while (used.has(target.toLowerCase())) target = path.join(output, folder, `${name} ${suffix++}.yml`);
  used.add(target.toLowerCase());
  writeYaml(target, requestFor(e, index + 1));
  counts[e.service] = (counts[e.service] || 0) + 1;
}

const lines = [
  '# ANU API v1 Bruno collection', '',
  'Open this directory in Bruno. Select the `Local` environment, set each service URL to the server you use, and put a current JWT in `accessToken` for protected requests.',
  '',
  `The collection contains ${entries.length} request definitions: ${counts['Main LMS']} main LMS, ${counts['Medica companion']} Medica companion, and ${counts['Recording upload service']} recording upload service requests.`,
  'See [ENDPOINTS.md](ENDPOINTS.md) for the complete method and path list with access mode, observed fields, and source file.',
  'The main LMS and Medica companion expose separate implementations of some paths. The recording upload process serves its own routes, so configure its URL independently.',
  '',
  'Request bodies list field names observed in handlers. They are starting templates, not validated example payloads; fill in real values and remove fields that do not apply. Empty file entries require selecting files in Bruno. Query and path placeholders also require values before sending.',
  'The refresh token route uses a cookie established by login. Public routes have no bearer token. The optional activity tracking route includes a bearer token when one is configured.',
  '',
  'The generated collection only includes mounted routes. `server/v1/routes/GetPracticeResults.js` has an unmounted route and is excluded.',
  '',
  'Regenerate after route changes with:', '',
  '```powershell',
  'node docs/extract-api-reference.cjs',
  'node tools/build-anu-bruno.cjs',
  '```', '',
  'Source for request paths, methods, observed fields, and access modes: `docs/ANU_API_INVENTORY.json`. The two recording upload routes are mounted in `server/v1/recording-upload-server.js`.',
  ''
];
fs.writeFileSync(path.join(output, 'README.md'), lines.join('\n'));
const table = [
  '# ANU v1 endpoint list', '',
  'Fields below are names observed in handlers and are not a complete validation schema.', '',
  '| Service | Method | Path | Access | Fields | Source |',
  '| --- | --- | --- | --- | --- | --- |'
];
for (const e of entries) {
  const fields = [
    e.params?.length && `path: ${e.params.join(', ')}`,
    e.query?.length && `query: ${e.query.join(', ')}`,
    e.body?.length && `body: ${e.body.join(', ')}`,
    e.upload?.length && `files: ${e.upload.join(', ')}`
  ].filter(Boolean).join('; ');
  const cells = [e.service, e.method, `\`${e.endpoint}\``, e.auth, fields || '—', `\`${e.routeFile}:${e.routeLine}\``];
  table.push(`| ${cells.map(x => String(x).replace(/\|/g, '\\|')).join(' | ')} |`);
}
fs.writeFileSync(path.join(output, 'ENDPOINTS.md'), table.join('\n') + '\n');
console.log(JSON.stringify({ total: entries.length, counts, files: used.size }));
