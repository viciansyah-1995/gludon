# MyFlimty Points System - Asana Tasks

## Project Context

Sistem point untuk MyFlimty dengan 2 tipe:
- **Product Points** - untuk scan produk
- **Transaction Points** - untuk transaksi

Konfigurasi point dilakukan di **Master Produk/Variant**.

---

## Task List

### Phase 1: Database Schema

- [ ] **1.1** Tambah field `product_points` dan `transaction_points` di tabel `product_variants`
- [ ] **1.2** Buat tabel `product_points_log` untuk history perubahan point
  - Fields: `id`, `product_variant_id`, `field_changed`, `old_value`, `new_value`, `changed_by`, `changed_at`, `reason`
- [ ] **1.3** Buat tabel `order_points` untuk record transaksi point
  - Fields: `id`, `order_id`, `user_id`, `point_type`, `points`, `created_at`
- [ ] **1.4** Update tabel `customer_points` (atau buat jika belum ada) untuk saldo customer

---

### Phase 2: Backend Development

- [ ] **2.1** API: Update product points (edit variant)
  - Endpoint: `PUT /api/products/:id/variant/:variantId`
  - Logic: auto-create log jika ada perubahan
- [ ] **2.2** API: Get point logs
  - Endpoint: `GET /api/products/:id/points-log`
  - Filters: by product, date, admin
- [ ] **2.3** Checkout Logic: Calculate points
  - Loop cart items
  - Hitung Product Points = Σ(point × qty)
  - Hitung Transaction Points = Σ(trans_point × qty)
- [ ] **2.4** Checkout Logic: Save to order_points
  - Create 2 records: product & transaction
- [ ] **2.5** Checkout Logic: Update customer balance

---

### Phase 3: Frontend Admin

- [ ] **3.1** Form edit product/variant
  - Tambah field "Product Points" dan "Transaction Points"
  - Validasi input (angka saja, min 0)
- [ ] **3.2** Page Point Logs
  - Tampilkan log dengan filter
  - Kolom: Date, Field, Change (old→new), Admin, Reason
  - Export to Excel button
- [ ] **3.3** Notification ke admin saat point berubah

---

### Phase 4: Checkout & Receipt

- [ ] **4.1** Hitung kedua tipe point saat checkout
- [ ] **4.2** Tampilkan di receipt:
  - Product Points: XXX
  - Transaction Points: XXX
  - Total Points: XXX

---

## Referensi

- Flowchart (Mermaid): `../myflimty-points/flowchart.md`
- Render: https://mermaid.live/

---

## Notes

- Point di-set per variant (bukan per master produk)
- Log otomatis dibuat saat admin ubah point
- Customer tidak bisa pilih persentase - otomatis dari nilai di master produk
- Kedua tipe point ditampilkan terpisah di receipt