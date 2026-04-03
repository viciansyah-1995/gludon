const fs = require('fs');
const path = require('path');

const API_BASE = process.env.PLANE_API_BASE_URL || 'https://api.plane.so';
const API_TOKEN = process.env.PLANE_API_TOKEN;
const WORKSPACE_SLUG = process.env.PLANE_WORKSPACE_SLUG || 'cabio-project';
const PROJECT_ID = process.env.PLANE_PROJECT_ID || '1660825f-2d9a-45cf-884b-a21bce65acca';
const DEFAULT_STATE = process.env.PLANE_DEFAULT_STATE || 'To-do';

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

async function createIssue(payload) {
  return requestJson(`${API_BASE}/api/v1/workspaces/${WORKSPACE_SLUG}/projects/${PROJECT_ID}/issues/`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

async function createSubIssue(parentId, title) {
  return requestJson(`${API_BASE}/api/v1/workspaces/${WORKSPACE_SLUG}/projects/${PROJECT_ID}/issues/${parentId}/sub-issues/`, {
    method: 'POST',
    body: JSON.stringify({ name: title }),
  });
}

async function main() {
  if (!API_TOKEN) fail('Missing PLANE_API_TOKEN environment variable.');

  const inputArg = process.argv[2];
  if (!inputArg) fail('Usage: node create-plane-issue.js <payload.json>');

  const inputPath = path.resolve(process.cwd(), inputArg);
  if (!fs.existsSync(inputPath)) fail(`Payload file not found: ${inputPath}`);

  const raw = fs.readFileSync(inputPath, 'utf8');
  const input = JSON.parse(raw);

  const states = await getStates();
  const wanted = input.state || DEFAULT_STATE;
  const state = Array.isArray(states)
    ? states.find((s) => (s.name || '').toLowerCase() === wanted.toLowerCase())
    : null;

  if (!state) {
    const names = Array.isArray(states) ? states.map((s) => s.name).join(', ') : 'unknown';
    fail(`State "${wanted}" not found. Available states: ${names}`);
  }

  const issuePayload = {
    name: input.title,
    description_html: input.description_html || `<p>${input.title}</p>`,
    state_id: state.id,
  };

  const issue = await createIssue(issuePayload);
  console.log(`Created issue: ${issue.id} | ${issue.sequence_id || '-'} | ${issue.name}`);

  if (Array.isArray(input.subtasks) && input.subtasks.length > 0) {
    for (const subtask of input.subtasks) {
      const created = await createSubIssue(issue.id, subtask);
      console.log(`  Sub-issue: ${created.id} | ${created.name}`);
    }
  }
}

main().catch((err) => fail(err.stack || err.message || String(err)));
