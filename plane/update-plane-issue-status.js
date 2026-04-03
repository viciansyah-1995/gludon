const API_BASE = process.env.PLANE_API_BASE_URL || 'https://api.plane.so';
const API_TOKEN = process.env.PLANE_API_TOKEN;
const WORKSPACE_SLUG = process.env.PLANE_WORKSPACE_SLUG || 'cabio-project';
const PROJECT_ID = process.env.PLANE_PROJECT_ID || '1660825f-2d9a-45cf-884b-a21bce65acca';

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

async function getIssue(issueId) {
  return requestJson(`${API_BASE}/api/v1/workspaces/${WORKSPACE_SLUG}/projects/${PROJECT_ID}/issues/${issueId}/`);
}

async function updateIssue(issueId, payload) {
  return requestJson(`${API_BASE}/api/v1/workspaces/${WORKSPACE_SLUG}/projects/${PROJECT_ID}/issues/${issueId}/`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

async function main() {
  if (!API_TOKEN) fail('Missing PLANE_API_TOKEN environment variable.');

  const issueId = process.argv[2];
  const targetStateName = process.argv[3];

  if (!issueId || !targetStateName) {
    fail('Usage: node update-plane-issue-status.js <issueId> <targetStateName>');
  }

  const states = await getStates();
  const targetState = Array.isArray(states)
    ? states.find((s) => (s.name || '').toLowerCase() === targetStateName.toLowerCase())
    : null;

  if (!targetState) {
    const names = Array.isArray(states) ? states.map((s) => s.name).join(', ') : 'unknown';
    fail(`State "${targetStateName}" not found. Available states: ${names}`);
  }

  const current = await getIssue(issueId);
  const updated = await updateIssue(issueId, {
    name: current.name,
    state_id: targetState.id,
  });

  console.log(`Updated issue: ${updated.id} | ${updated.sequence_id || '-'} | ${updated.name}`);
  console.log(`New state: ${targetState.name}`);
}

main().catch((err) => fail(err.stack || err.message || String(err)));
