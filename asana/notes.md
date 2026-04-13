# MyFlimty Points System - Project Notes

## Overview
Sistem point untuk MyFlimty dengan 2 tipe: **Product Points** dan **Transaction Points**

---

## Skema Point

| Jenis Point | Sumber | Rumus |
|-------------|--------|-------|
| Product Points | Nilai point per SKU (di master produk) | point × qty |
| Transaction Points | Nilai point per SKU (di master produk) | point × qty |

---

## Konfigurasi di Master Produk

Setiap variant punya 2 field point:
- `product_points` - untuk scan produk
- `transaction_points` - untuk transaksi

---

## Flowchart

File: `../myflimty-points/flowchart.md`

Buka via: https://mermaid.live/

### Diagram Utama:
1. Admin Configuration Flow
2. Checkout & Point Calculation Flow
3. Point History & Logs Flow
4. Complete System Overview

---

## Database

### Tabel Utama:
- `products` / `product_variants` - tambah field `product_points`, `transaction_points`
- `product_points_log` - history perubahan point
- `order_points` -记录 transaksi point
- `customer_points` - saldo point customer

---

## Menu Portal Admin

- Products → Edit Variant → Input Points
- Point Logs (untuk tracking perubahan)
- Reports

---

## Estimasi Task

1. **Database Schema**
   - Tambah field di product_variants
   - Buat tabel product_points_log
   - Buat tabel order_points
   - Update customer_points

2. **Backend**
   - API update product points
   - Auto-create log saat perubahan
   - Kalkulasi point saat checkout
   - Update customer balance

3. **Frontend Admin**
   - Form input points di edit product
   - Tampilan log perubahan point
   - Export log

4. **Checkout & Receipt**
   - Hitung kedua tipe point
   - Tampilkan di receipt

---

## Referensi

- Flowchart: `../myflimty-points/flowchart.md`
- Render diagram: https://mermaid.live/