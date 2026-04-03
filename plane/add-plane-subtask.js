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

async function addSubtask(issueId, title) {
  return requestJson(`${API_BASE}/api/v1/workspaces/${WORKSPACE_SLUG}/projects/${PROJECT_ID}/issues/${issueId}/sub-issues/`, {
    method: 'POST',
    body: JSON.stringify({ name: title }),
  });
}

async function main() {
  if (!API_TOKEN) fail('Missing PLANE_API_TOKEN environment variable.');

  const issueId = process.argv[2];
  const title = process.argv.slice(3).join(' ').trim();

  if (!issueId || !title) {
    fail('Usage: node add-plane-subtask.js <issueId> <subtaskTitle>');
  }

  const created = await addSubtask(issueId, title);
  console.log(`Created subtask: ${created.id} | ${created.name}`);
}

main().catch((err) => fail(err.stack || err.message || String(err)));
