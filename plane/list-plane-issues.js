const API_BASE = process.env.PLANE_API_BASE_URL || 'https://api.plane.so';
const API_TOKEN = process.env.PLANE_API_TOKEN;
const WORKSPACE_SLUG = process.env.PLANE_WORKSPACE_SLUG || 'cabio-project';
const PROJECT_ID = process.env.PLANE_PROJECT_ID || '1660825f-2d9a-45cf-884b-a21bce65acca';
const STATE_FILTER = process.env.PLANE_STATE_FILTER || '';
const LIMIT = Number(process.env.PLANE_ISSUES_LIMIT || 50);

function fail(message) {
  console.error(message);
  process.exit(1);
}

async function requestJson(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_TOKEN,
      ...(options.headers || {}),
    },
  });

  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText}: ${typeof data === 'string' ? data : JSON.stringify(data)}`);
  }

  return data;
}

async function getStates() {
  return requestJson(`${API_BASE}/api/v1/workspaces/${WORKSPACE_SLUG}/projects/${PROJECT_ID}/states/`);
}

async function getIssues() {
  return requestJson(`${API_BASE}/api/v1/workspaces/${WORKSPACE_SLUG}/projects/${PROJECT_ID}/issues/?limit=${LIMIT}`);
}

async function main() {
  if (!API_TOKEN) fail('Missing PLANE_API_TOKEN environment variable.');

  const states = await getStates();
  const stateMap = new Map(Array.isArray(states) ? states.map((s) => [s.id, s.name]) : []);

  const issues = await getIssues();
  const items = Array.isArray(issues) ? issues : (issues.results || []);

  const filtered = STATE_FILTER
    ? items.filter((issue) => (stateMap.get(issue.state_id) || '').toLowerCase() === STATE_FILTER.toLowerCase())
    : items;

  if (!filtered.length) {
    console.log('No issues found.');
    return;
  }

  for (const issue of filtered) {
    const stateName = stateMap.get(issue.state_id) || 'Unknown';
    const seq = issue.sequence_id ? `#${issue.sequence_id}` : issue.id;
    console.log(`${seq} | ${stateName} | ${issue.name}`);
  }
}

main().catch((err) => fail(err.stack || err.message || String(err)));
