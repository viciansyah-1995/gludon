# Ringkasan Konfigurasi OpenClaw Aktif

Tanggal acuan: 2026-03-29

## Channel

### Telegram
- enabled: `true`
- groupPolicy: `open`
- requireMention: `true`
- streaming: `partial`

### WhatsApp
- enabled: `false`

## Model
- primary: `openai-codex/gpt-5.4`
- fallback 1: `ollama/minimax-m2.5:cloud`
- fallback 2: `minimax/MiniMax-M2.7`

## Ollama
- baseUrl: `http://127.0.0.1:11434`
- api: `ollama`
- model snapshot saat ini: `minimax-m2.5:cloud`

## File penting
- config aktif: `C:\Users\Administrator\.openclaw\openclaw.json`
- snapshot workspace: `snapshots/openclaw-2026-03-29.json`
- panduan restore: `snapshots/README-openclaw-restore.md`
- catatan memori: `memory/2026-03-29.md`

## Restore cepat (3 langkah)
1. Salin isi `snapshots/openclaw-2026-03-29.json`
2. Tempel ke `C:\Users\Administrator\.openclaw\openclaw.json`
3. Restart gateway lalu cek `openclaw status --deep`
