# Plane Integration Workspace

Folder kerja lokal untuk integrasi Plane.

Target project URL:
- https://app.plane.so/cabio-project

Catatan:
- Jangan commit token mentah ke repo publik.
- Simpan credential di file lokal non-public atau environment variable.

## Local API Flow

Script utama:
- `create-plane-issue.js`
- `update-plane-issue-status.js`
- `list-plane-issues.js`
- `add-plane-subtask.js`

Environment variables yang dipakai:
- `PLANE_API_TOKEN` (wajib)
- `PLANE_API_BASE_URL` (default: `https://api.plane.so`)
- `PLANE_WORKSPACE_SLUG` (default: `cabio-project`)
- `PLANE_PROJECT_ID` (default: `1660825f-2d9a-45cf-884b-a21bce65acca`)
- `PLANE_DEFAULT_STATE` (default: `To-do`)
- `PLANE_STATE_FILTER` (opsional)
- `PLANE_ISSUES_LIMIT` (default: `50`)

## Cara pakai

### 1) Create issue baru

```powershell
node .\create-plane-issue.js .\marketing-task.json
```

### 2) Update status issue

```powershell
node .\update-plane-issue-status.js <issueId> "Doing"
```

Contoh:

```powershell
node .\update-plane-issue-status.js 8d3b9f1a-xxxx-xxxx-xxxx-xxxxxxxxxxxx "Review"
```

### 3) List issues

```powershell
node .\list-plane-issues.js
```

Filter per state:

```powershell
$env:PLANE_STATE_FILTER="Doing"
node .\list-plane-issues.js
```

### 4) Add subtask ke issue existing

```powershell
node .\add-plane-subtask.js <issueId> "1. [Marketing] : Kumpulkan pain points proses kerja marketing saat ini"
```

## Contoh payload

Lihat file:
- `marketing-task.json`

Format payload:

```json
{
  "title": "[Marketing] - Assessment kebutuhan tim marketing dan breakdown implementasi",
  "state": "To-do",
  "description_html": "<p>Deskripsi task</p>",
  "subtasks": [
    "1. [Marketing] : Sub task pertama"
  ]
}
```

## Status convention

Gunakan nama state Plane yang cocok dengan flow topic ini:
- `Backlog`
- `To-do`
- `Doing`
- `Review`
- `Done`

Kalau nama state di Plane berbeda, script akan fail dan menampilkan daftar state yang tersedia.
