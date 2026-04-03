# Kirim Token Plane via Private Chat

Kalau kamu mau lanjut koneksi Plane dengan aman, kirim **token baru** lewat **private chat / DM**, jangan di grup.

## Tujuan
Supaya Atomic Heart bisa lanjut validasi integrasi Plane dan menyiapkan jalur eksekusi yang aman untuk workspace berikut:

- Workspace slug: `cabio-project`
- Project name: `CABIO Project`
- Project id: `1660825f-2d9a-45cf-884b-a21bce65acca`
- Plane app URL: `https://app.plane.so/cabio-project`

## Yang perlu dikirim via DM
- `PLANE_API_TOKEN` baru yang **masih valid**
- Opsional: nama project target (kalau nanti ada project lain)

## Penting
- **Jangan kirim token di grup**
- **Jangan pakai token lama** yang pernah bocor
- Setelah token dikirim via DM, Atomic Heart bisa lanjut bantu:
  1. validasi token
  2. cek akses workspace/project
  3. siapkan flow supaya request dari topic ini bisa diteruskan ke Plane

## Catatan realitas teknis
Mengirim token via DM **lebih aman**, tapi itu **tidak otomatis** berarti token sudah tersimpan permanen di host environment.

Agar nanti workflow dari topic ini bisa benar-benar otomatis ke Plane, langkah ideal berikutnya tetap salah satu dari ini:
- set `PLANE_API_TOKEN` di host environment, atau
- sediakan mekanisme secret lokal yang aman

## Template pesan DM
Kamu bisa copy format ini saat japri:

```text
Lanjut Plane.
Token baru: <ISI_TOKEN_BARU_DI_SINI>
Workspace: cabio-project
Project: CABIO Project
Project ID: 1660825f-2d9a-45cf-884b-a21bce65acca
```
