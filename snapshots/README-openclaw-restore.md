# OpenClaw Config Snapshot — 2026-03-29

Dokumen ini dibuat sebagai referensi restore kalau konfigurasi OpenClaw berubah, ketimpa, atau lupa state yang dianggap stabil.

## Snapshot utama

- Snapshot config: `snapshots/openclaw-2026-03-29.json`
- Catatan perubahan: `memory/2026-03-29.md`
- Target file aktif OpenClaw:
  - `C:\Users\Administrator\.openclaw\openclaw.json`

## State yang disepakati

### Channels

#### Telegram
- `enabled = true`
- `groupPolicy = "open"`
- `groups["*"].requireMention = true`
- `streaming = "partial"`

#### WhatsApp
- `enabled = false`

### Models
- Primary: `openai-codex/gpt-5.4`
- Fallback #1: `ollama/minimax-m2.5:cloud`
- Fallback #2: `minimax/MiniMax-M2.7`

### Ollama provider
- `baseUrl = http://127.0.0.1:11434`
- `api = "ollama"`
- model tersedia saat snapshot dibuat: `minimax-m2.5:cloud`

## Kapan pakai snapshot ini

Gunakan snapshot ini kalau:
- Telegram group tiba-tiba tidak respons lagi
- WhatsApp tidak sengaja aktif lagi
- urutan model berubah
- fallback model hilang
- config `openclaw.json` rusak / ketimpa

## Cara restore manual

### Opsi aman (manual copy)
1. Buka file snapshot:
   - `snapshots/openclaw-2026-03-29.json`
2. Bandingkan dengan file aktif:
   - `C:\Users\Administrator\.openclaw\openclaw.json`
3. Ganti isi file aktif dengan isi snapshot jika memang ingin restore total.
4. Restart gateway OpenClaw.
5. Verifikasi dengan:
   - `openclaw status --deep`

### Checklist setelah restore
- Telegram channel: `ON`
- Telegram health: `OK`
- WhatsApp: `disabled`
- Group policy Telegram: `open`
- Require mention Telegram: `true`
- Primary model: `openai-codex/gpt-5.4`

## Catatan penting

Snapshot ini menyimpan konfigurasi sensitif, termasuk token/config channel. Jangan dibagikan ke repo publik.

Kalau nanti ada perubahan baru yang dianggap lebih stabil, buat snapshot baru dengan nama tanggal baru daripada menimpa file ini.
