# AGENT.md

Panduan ini menjadi acuan utama untuk AI coding agent saat mengerjakan project sistem operasional dan keuangan usaha mebel berbasis Next.js + Supabase + TypeScript + Tailwind + shadcn/ui.

Agent wajib membaca dan mengikuti dokumen ini sebelum membuat, mengubah, atau menghapus file project manapun.

---

## 1. Tujuan Project

Project ini adalah sistem web untuk usaha mebel custom (made by order). Sistem digunakan untuk mencatat:

1. Pesanan penjualan
2. Pembayaran pelanggan, termasuk DP, cicilan, dan pelunasan
3. Piutang pelanggan
4. Pembelian bahan baku, alat, dan kebutuhan operasional
5. Absensi karyawan harian
6. Lembur harian
7. Gaji mingguan manual
8. Upload foto nota atau bukti transaksi
9. Dashboard keuangan dan operasional
10. Export laporan Excel

Sistem ini bukan sistem akuntansi penuh. Fokus utama adalah pencatatan operasional, arus kas, piutang, dan estimasi laba bersih pesanan berdasarkan total biaya pesanan yang dihitung manual oleh owner.

---

## 2. Tech Stack Wajib

Gunakan stack berikut tanpa penggantian kecuali ada instruksi eksplisit dari user:

- Next.js App Router
- TypeScript
- Supabase untuk database PostgreSQL, authentication, dan storage
- Tailwind CSS untuk styling
- shadcn/ui untuk komponen UI
- React Hook Form untuk form kompleks
- Zod untuk validasi form dan schema input
- TanStack Table untuk tabel data
- date-fns untuk format tanggal dan perhitungan periode
- xlsx untuk export Excel
- lucide-react untuk semua ikon di UI

Jangan menggunakan emoji di manapun dalam kode. Gunakan ikon dari lucide-react sebagai pengganti.

---

## 3. Aturan Struktur Kode

Aturan ini wajib diterapkan di seluruh project tanpa pengecualian:

1. Maksimal 150 baris per file.
2. Setiap file hanya boleh memiliki satu tanggung jawab (Single Responsibility Principle).
3. Pisahkan routes, controllers, services, utils, dan types ke folder masing-masing.
4. Komponen React maksimal 100 baris. Jika lebih, pecah menjadi sub-komponen.
5. Jangan menulis query Supabase langsung berulang di banyak komponen. Gunakan abstraction di folder server/queries.
6. Jangan menggunakan `any` secara sembarangan di TypeScript.
7. Semua logic bisnis penting ditulis di service atau helper, bukan di komponen UI.
8. Gunakan TypeScript type yang jelas untuk setiap entity utama.
9. Hindari hardcode role, status, dan kategori langsung di banyak file. Gunakan enum atau constant terpusat.

---

## 4. Prinsip Pengerjaan Agent

1. Prioritaskan struktur yang rapi, eksplisit, dan mudah dibaca.
2. Jangan membuat fitur di luar scope tanpa alasan kuat.
3. Jangan menambahkan stok otomatis, jurnal akuntansi, depresiasi aset, atau produksi detail pada versi awal.
4. Semua query database harus memperhatikan role dan hak akses user.
5. UI harus sederhana, responsif, dan mudah dipakai oleh admin non-teknis.
6. Jangan membuat dashboard yang mencampur laba pesanan dengan arus kas.
7. Jangan mengurangi laba pesanan dengan pembelian atau gaji lagi karena total biaya pesanan sudah dihitung manual secara all-in.

---

## 5. Konsep Bisnis Utama

### 5.1 Sistem Made by Order

Produk mebel dibuat berdasarkan pesanan pelanggan. Master produk tetap ada sebagai template agar input lebih rapi dan tidak salah ketik.

Contoh master produk: Lemari 2 Pintu, Meja Makan, Kitchen Set, Meja Belajar, Rak TV.

Harga jual dan deskripsi custom tetap bisa diubah pada transaksi penjualan.

### 5.2 Tidak Ada Stok Otomatis di Versi Awal

Jangan membuat fitur stok barang otomatis pada MVP. Sistem hanya mencatat pembelian, penjualan, absensi, gaji, pembayaran, dan laporan.

Stok bahan baku atau stok produk dapat menjadi fitur versi lanjutan.

---

## 6. Istilah Penting Sistem

Gunakan istilah berikut secara konsisten di UI, database, dan laporan:

| Istilah | Arti |
|---|---|
| Pesanan Penjualan | Transaksi penjualan berbasis pesanan pelanggan |
| Detail Penjualan | Item produk dalam satu pesanan |
| Total Biaya Pesanan | Biaya manual all-in yang dihitung owner |
| Laba Bersih Pesanan | Total penjualan dikurangi total biaya pesanan |
| Status Pesanan | Status pengerjaan barang |
| Status Pembayaran | Status pembayaran pelanggan |
| Piutang Pelanggan | Sisa pembayaran pelanggan yang belum lunas |
| Arus Kas | Uang masuk dan uang keluar nyata |
| Gaji Mingguan | Nominal gaji yang diinput manual per karyawan per minggu |

Jangan menggunakan istilah HPP sebagai label utama di UI. Gunakan Total Biaya Pesanan karena biaya ini sudah mencakup bahan, alat, gaji, listrik, air, makan, ongkir, sewa jasa, dan biaya lain yang dihitung manual oleh owner.

---

## 7. Aturan Perhitungan Laba

### 7.1 Rumus Utama

```txt
Laba Bersih Pesanan = Total Penjualan - Total Biaya Pesanan
```

### 7.2 Total Biaya Pesanan

Total Biaya Pesanan adalah angka manual yang diinput pada detail item penjualan. Angka ini sudah mencakup seluruh biaya terkait pesanan:

- Bahan baku
- Alat atau perlengkapan
- Gaji karyawan
- Uang lembur
- Sewa jasa
- Ongkir
- Listrik, air, makan
- Biaya operasional lain yang dianggap masuk ke pesanan

### 7.3 Aturan Anti Double Counting

Pembelian, gaji, lembur, dan pengeluaran lain tetap dicatat sebagai track record kas keluar. Namun angka tersebut tidak boleh dikurangkan lagi dari Laba Bersih Pesanan.

Contoh salah:

```txt
Laba = Penjualan - Total Biaya Pesanan - Pembelian - Gaji
```

Contoh benar:

```txt
Laba Bersih Pesanan = Penjualan - Total Biaya Pesanan
Arus Kas = Kas Masuk - Kas Keluar
```

Laba Bersih Pesanan dan Arus Kas harus ditampilkan sebagai metrik yang terpisah.

---

## 8. Aturan Detail Penjualan dan Quantity

Satu transaksi penjualan dapat memiliki lebih dari satu produk atau item.

Total Biaya Pesanan diinput per baris item penjualan untuk seluruh quantity pada baris tersebut, bukan wajib per unit.

Contoh:

| Produk | Qty | Harga Jual per Unit | Total Jual | Total Biaya Pesanan | Laba Bersih |
|---|---:|---:|---:|---:|---:|
| Lemari Custom | 2 | Rp3.000.000 | Rp6.000.000 | Rp4.200.000 | Rp1.800.000 |

Artinya Rp4.200.000 adalah total biaya untuk 2 unit lemari tersebut.

Sistem boleh menampilkan estimasi biaya per unit secara otomatis:

```txt
Biaya per Unit = Total Biaya Pesanan / Qty
```

Jika dua item memiliki ukuran, bahan, atau custom yang berbeda, item harus dipisah menjadi baris berbeda.

---

## 9. Status Pesanan dan Status Pembayaran

Status pesanan dan status pembayaran harus dipisahkan. Jangan digabung menjadi satu status.

### 9.1 Status Pesanan

Gunakan status pesanan berikut:

- Diproses
- Selesai
- Diambil/Dikirim
- Batal

Status ini menunjukkan proses pengerjaan barang.

### 9.2 Status Pembayaran

Gunakan status pembayaran berikut:

- Belum Bayar
- DP
- Cicilan
- Lunas
- Lebih Bayar

Status pembayaran dihitung otomatis dari total pembayaran terhadap total penjualan:

| Kondisi | Status Pembayaran |
|---|---|
| Total dibayar = 0 | Belum Bayar |
| Total dibayar lebih dari 0, jumlah pembayaran = 1, belum lunas | DP |
| Total dibayar lebih dari 0, jumlah pembayaran lebih dari 1, belum lunas | Cicilan |
| Total dibayar = total penjualan | Lunas |
| Total dibayar lebih dari total penjualan | Lebih Bayar |

Satu pesanan penjualan wajib bisa memiliki banyak pembayaran.

---

## 10. Pembayaran Pelanggan

Pembayaran pelanggan disimpan terpisah dari pesanan penjualan.

Satu pesanan dapat memiliki pembayaran berupa DP, cicilan, dan pelunasan.

Setiap pembayaran dapat memiliki satu foto bukti bayar.

Rumus:

```txt
Total Dibayar = SUM(semua pembayaran untuk pesanan tersebut)
Sisa Piutang = Total Penjualan - Total Dibayar
```

Jika sisa piutang lebih dari 0, pesanan masih memiliki piutang aktif.

Jika total dibayar lebih dari total penjualan, tampilkan sebagai Lebih Bayar.

---

## 11. Pembelian

Pembelian bahan baku, alat, perlengkapan, dan kebutuhan operasional menggunakan satu modul pembelian.

Jangan membuat tabel terpisah seperti pembelian_bahan dan pembelian_alat.

Gunakan struktur header pembelian dengan detail item pembelian. Kategori diletakkan pada detail item, bukan pada header, karena satu nota bisa berisi item dengan kategori berbeda.

Kategori item pembelian:

- Bahan Baku
- Bahan Finishing
- Bahan Penunjang
- Alat Kerja
- Perlengkapan Kerja
- Operasional
- Servis/Perbaikan
- Lain-lain

Satu pembelian dapat memiliki satu foto nota atau bukti transaksi.

---

## 12. Absensi, Lembur, dan Gaji

### 12.1 Absensi

Absensi digunakan sebagai track record kehadiran karyawan harian.

Status absensi:

- Hadir
- Izin
- Tidak Hadir

### 12.2 Lembur

Lembur dicatat per hari. Setiap catatan lembur berisi:

- Tanggal
- Karyawan
- Jam lembur atau durasi lembur
- Nominal uang lembur (input manual)
- Catatan

### 12.3 Gaji Mingguan

Gaji mingguan diinput manual oleh Admin. Periode gaji menggunakan Senin sampai Minggu.

Sistem boleh menampilkan rekap absensi dan lembur untuk membantu admin, tetapi nominal gaji final tetap input manual.

```txt
Periode Mingguan = Senin sampai Minggu
```

Status gaji mingguan:

- Draft
- Dibayar
- Batal

---

## 13. Role dan Hak Akses

Sistem memiliki dua role:

1. Admin
2. Staff Absensi

### 13.1 Admin

Admin memiliki akses penuh:

- Dashboard penuh
- CRUD master data
- CRUD pesanan penjualan
- CRUD pembayaran pelanggan
- CRUD pembelian
- CRUD absensi
- CRUD lembur
- CRUD gaji mingguan
- Lihat laporan
- Export Excel
- Upload foto transaksi

### 13.2 Staff Absensi

Staff Absensi hanya boleh:

- Melihat master data
- Melihat transaksi penjualan (tanpa kolom laba dan total biaya pesanan)
- Melihat transaksi pembelian
- Create absensi
- Create lembur
- Melihat rekap absensi

Staff Absensi tidak boleh:

- Create, update, delete master data
- Create, update, delete transaksi penjualan
- Create, update, delete transaksi pembelian
- Mengubah pembayaran pelanggan
- Mengubah gaji mingguan
- Melihat laba bersih pesanan
- Melihat total biaya pesanan
- Export laporan keuangan

Implementasi permission wajib dilakukan di UI dan server action/API layer. Jangan hanya menyembunyikan tombol di UI.

---

## 14. Dashboard

Dashboard harus memisahkan Laba Bersih Pesanan dan Arus Kas di dua seksi berbeda.

### 14.1 Seksi Laba Pesanan

Tampilkan card:

- Total Penjualan bulan ini
- Total Biaya Pesanan bulan ini
- Laba Bersih Pesanan bulan ini
- Margin Laba
- Jumlah Pesanan
- Pesanan belum lunas
- Total Piutang Pelanggan

Rumus:

```txt
Total Penjualan = SUM(total nilai pesanan)
Total Biaya Pesanan = SUM(total biaya pesanan dari detail item)
Laba Bersih Pesanan = Total Penjualan - Total Biaya Pesanan
Margin Laba = Laba Bersih Pesanan / Total Penjualan * 100
```

### 14.2 Seksi Arus Kas

Tampilkan card:

- Kas masuk bulan ini
- Kas keluar bulan ini
- Selisih kas bulan ini
- Pembelian bulan ini
- Gaji minggu ini
- Total pembayaran pelanggan

Rumus:

```txt
Kas Masuk = SUM(pembayaran pelanggan)
Kas Keluar = SUM(pembelian + gaji dibayar)
Selisih Kas = Kas Masuk - Kas Keluar
```

Jangan memakai Kas Keluar untuk mengurangi Laba Bersih Pesanan.

---

## 15. Laporan dan Export Excel

Fitur export Excel wajib disiapkan untuk:

1. Laporan Penjualan
2. Laporan Pembelian
3. Laporan Gaji Mingguan
4. Laporan Piutang
5. Laporan Arus Kas

### 15.1 Laporan Penjualan

Kolom minimal: Tanggal, No Pesanan, Pelanggan, Produk, Deskripsi Custom, Qty, Harga Jual per Unit, Total Jual, Total Biaya Pesanan, Laba Bersih Pesanan, Total Dibayar, Sisa Piutang, Status Pesanan, Status Pembayaran.

### 15.2 Laporan Pembelian

Kolom minimal: Tanggal, No Pembelian, Supplier, Item, Kategori, Qty, Harga Satuan, Total, Metode Bayar, Catatan.

### 15.3 Laporan Gaji Mingguan

Kolom minimal: Periode Mulai, Periode Selesai, Karyawan, Total Hadir, Total Lembur, Gaji Manual, Uang Lembur, Bonus, Potongan, Total Gaji, Status Bayar.

### 15.4 Laporan Piutang

Kolom minimal: No Pesanan, Tanggal, Pelanggan, Total Penjualan, Total Dibayar, Sisa Piutang, Status Pembayaran, Tanggal Pembayaran Terakhir.

---

## 16. Upload Foto dan Supabase Storage

Gunakan Supabase Storage untuk menyimpan file upload.

Upload foto dibutuhkan untuk:

- Pesanan penjualan, untuk foto nota utama
- Pembayaran pelanggan, untuk bukti DP, cicilan, atau pelunasan
- Pembelian, untuk foto nota atau bukti transfer

Absensi tidak perlu upload foto.

Aturan upload:

1. Batasi format file ke JPG, JPEG, PNG, atau PDF.
2. Validasi ukuran file di sisi client dan server.
3. Simpan path file di database, bukan binary.
4. Gunakan struktur folder storage yang rapi.

Struktur folder storage:

```txt
sales/{sale_id}/nota.{ext}
payments/{payment_id}/bukti.{ext}
purchases/{purchase_id}/nota.{ext}
```

---

## 17. Struktur Folder Next.js

```txt
app/
  (auth)/
    login/
      page.tsx
  (dashboard)/
    dashboard/
      page.tsx
    sales/
      page.tsx
      new/
        page.tsx
      [id]/
        page.tsx
    purchases/
      page.tsx
      new/
        page.tsx
      [id]/
        page.tsx
    payments/
      page.tsx
    receivables/
      page.tsx
    attendance/
      page.tsx
    overtime/
      page.tsx
    payroll/
      page.tsx
    reports/
      page.tsx
    master/
      products/
        page.tsx
      customers/
        page.tsx
      suppliers/
        page.tsx
      employees/
        page.tsx
      purchase-categories/
        page.tsx
  api/
    export/
      sales/
        route.ts
      purchases/
        route.ts
      payroll/
        route.ts
      receivables/
        route.ts
components/
  ui/
  layout/
  forms/
  tables/
  dashboard/
lib/
  supabase/
  validations/
  constants/
  utils/
  permissions/
  calculations/
  export/
server/
  actions/
  queries/
types/
  database.ts
  app.ts
supabase/
  migrations/
```

Boleh menyesuaikan struktur jika ada alasan teknis yang jelas, tetapi jangan membuat struktur acak.

---

## 18. Skema Database Supabase

Gunakan PostgreSQL migration di folder supabase/migrations.

### 18.1 Profiles

Tabel `profiles`:

- `id` uuid primary key, referensi ke auth user
- `full_name` text
- `role` text, nilai: admin atau attendance_staff
- `created_at` timestamptz
- `updated_at` timestamptz

### 18.2 Master Data

Tabel yang diperlukan:

- `products`
- `customers`
- `suppliers`
- `employees`
- `purchase_categories`

Gunakan kolom `is_active` boolean pada semua master data untuk soft disable agar data lama tidak rusak.

### 18.3 Sales

- `sales`: header pesanan, berisi pelanggan, tanggal, status pesanan, catatan, path foto nota
- `sales_items`: produk, qty, harga jual per unit, total biaya pesanan, catatan biaya
- `sales_payments`: nominal, tanggal, metode pembayaran, path bukti bayar

### 18.4 Purchases

- `purchases`: header pembelian, berisi supplier, tanggal, metode bayar, catatan, path foto nota
- `purchase_items`: nama item, category_id, qty, harga satuan, total

`purchase_items` wajib memiliki `category_id`.

### 18.5 Attendance dan Payroll

- `attendance_records`: karyawan, tanggal, status (Hadir, Izin, Tidak Hadir), catatan
- `overtime_records`: karyawan, tanggal, durasi jam, nominal manual, catatan
- `weekly_payrolls`: periode mulai, periode selesai, status (Draft, Dibayar, Batal)
- `weekly_payroll_items`: payroll_id, employee_id, gaji manual, bonus, potongan, uang lembur, total gaji

---

## 19. Naming Convention Database

Gunakan snake_case untuk semua nama tabel dan kolom.

Contoh: `sales_items`, `total_order_cost`, `payment_status`, `order_status`, `created_at`, `updated_at`.

Gunakan `created_at` dan `updated_at` sebagai timestamp standar di semua tabel.

Gunakan soft delete hanya jika memang dibutuhkan. Untuk MVP, cukup gunakan `is_active` pada master data.

---

## 20. Validasi Form

Gunakan Zod untuk semua validasi form.

Aturan validasi wajib:

1. Qty harus lebih dari 0.
2. Harga jual tidak boleh negatif.
3. Total biaya pesanan tidak boleh negatif.
4. Pembayaran tidak boleh negatif.
5. Pembayaran boleh lebih dari total penjualan, tetapi status harus menjadi Lebih Bayar.
6. Tanggal transaksi wajib diisi.
7. Pelanggan wajib dipilih pada pesanan penjualan.
8. Supplier opsional pada pembelian sesuai kebutuhan form.
9. Karyawan wajib dipilih pada absensi, lembur, dan payroll.

---

## 21. Helper Perhitungan

Buat helper khusus untuk semua perhitungan agar tidak ada duplikasi logic.

Lokasi:

```txt
lib/calculations/sales.ts
lib/calculations/payments.ts
lib/calculations/date-range.ts
lib/calculations/dashboard.ts
```

Helper minimal yang wajib dibuat:

```ts
calculateSalesItemTotal(qty, unitPrice)
calculateSalesItemProfit(totalPrice, totalOrderCost)
calculateSalesSummary(items)
calculatePaymentSummary(totalSales, payments)
getPaymentStatus(totalSales, payments)
getWeekRange(date)
```

---

## 22. UI dan UX

Prinsip UI:

1. Sidebar untuk navigasi utama.
2. Card untuk ringkasan dashboard.
3. Tabel untuk daftar data.
4. Dialog atau halaman khusus untuk form create/edit.
5. Badge untuk status pesanan dan status pembayaran.
6. Format mata uang Rupiah di semua angka uang.
7. Tampilkan empty state saat data kosong.
8. Tampilkan loading state saat query berjalan.
9. Tampilkan pesan error yang mudah dipahami user.
10. Jangan menampilkan istilah teknis database ke user.
11. Gunakan ikon dari lucide-react, bukan emoji.

Menu utama sidebar:

- Dashboard
- Pesanan Penjualan
- Pembayaran
- Piutang
- Pembelian
- Absensi
- Lembur
- Gaji Mingguan
- Laporan
- Master Data
- Pengaturan User

---

## 23. Format Rupiah dan Tanggal

Format Rupiah standar Indonesia:

```txt
Rp3.500.000
```

Format tanggal yang mudah dibaca:

```txt
26 Mei 2026
```

Format periode mingguan:

```txt
Senin, 20 Mei 2026 - Minggu, 26 Mei 2026
```

---

## 24. Batasan MVP

Fitur wajib untuk MVP:

1. Login user
2. Role Admin dan Staff Absensi
3. Master produk, pelanggan, supplier, karyawan, kategori pembelian
4. Pesanan penjualan dengan banyak item
5. Total biaya pesanan manual per item
6. Pembayaran multi tahap per pesanan
7. Piutang otomatis
8. Pembelian dengan kategori per item
9. Absensi harian
10. Lembur harian dengan nominal manual
11. Gaji mingguan manual
12. Upload foto penjualan, pembayaran, dan pembelian
13. Dashboard utama
14. Export Excel untuk semua laporan

Fitur yang ditunda ke versi lanjutan:

1. Stok otomatis
2. Jurnal akuntansi debit kredit
3. Neraca dan laporan akuntansi formal
4. Depresiasi aset
5. Produksi detail per bahan
6. Approval workflow kompleks
7. Multi cabang
8. Integrasi WhatsApp
9. Integrasi payment gateway

---

## 25. Larangan untuk Agent

Agent tidak boleh:

1. Mengubah konsep Total Biaya Pesanan menjadi HPP akuntansi standar.
2. Menghitung laba bersih dengan mengurangi pembelian dan gaji lagi.
3. Menambahkan stok otomatis tanpa instruksi.
4. Menggabungkan status pesanan dan status pembayaran menjadi satu status.
5. Membuat pembelian bahan dan pembelian alat sebagai tabel terpisah.
6. Memberi Staff Absensi akses edit transaksi keuangan.
7. Menjadikan biaya per unit sebagai input utama. Input utama adalah total biaya pesanan per baris item.
8. Menghapus data transaksi yang sudah terkait pembayaran tanpa validasi.
9. Menggunakan `any` secara sembarangan di TypeScript.
10. Menulis query Supabase langsung berulang di banyak komponen tanpa abstraction.
11. Menggunakan emoji di manapun dalam kode. Gunakan ikon dari lucide-react.
12. Membuat file melebihi 150 baris.
13. Membuat komponen React melebihi 100 baris tanpa dipecah ke sub-komponen.
14. Mencampur tanggung jawab berbeda dalam satu file.

---

## 26. Prioritas Implementasi

Kerjakan project dengan urutan berikut:

1. Setup Next.js, TypeScript, Tailwind, shadcn/ui
2. Setup Supabase client, auth, dan environment variable
3. Buat migration database awal
4. Buat role dan permission dasar
5. Buat layout dashboard dan sidebar
6. Buat master data
7. Buat pesanan penjualan dan detail item
8. Buat pembayaran DP, cicilan, dan pelunasan
9. Buat piutang otomatis
10. Buat pembelian dan detail pembelian
11. Buat absensi dan lembur
12. Buat gaji mingguan
13. Buat dashboard
14. Buat upload foto ke Supabase Storage
15. Buat export Excel
16. Rapikan validasi, empty state, loading state, dan error handling

---

## 27. Definisi Selesai

Satu fitur dianggap selesai jika memenuhi kriteria berikut:

1. Form memiliki validasi Zod.
2. Data tersimpan di Supabase dengan struktur benar.
3. UI menampilkan loading, error, dan empty state.
4. Hak akses role diterapkan di UI dan server layer.
5. Data tampil di tabel atau detail page.
6. Angka uang diformat Rupiah.
7. Perhitungan tidak duplikatif dan menggunakan helper.
8. Tidak ada error TypeScript.
9. Tidak ada logic bisnis penting yang hanya tersimpan di komponen UI.
10. Fitur tidak melanggar aturan bisnis di AGENT.md.
11. Tidak ada emoji dalam kode. Semua ikon menggunakan lucide-react.
12. Tidak ada file yang melebihi batas panjang yang ditentukan.

---

## 28. Catatan Penting untuk Agent

Sistem ini harus dibuat sederhana tetapi akurat. Jangan memaksakan pola akuntansi penuh. Owner menghitung Total Biaya Pesanan secara manual dan sistem hanya menyimpan, menghitung laba pesanan, mencatat pembayaran, mencatat kas keluar, dan menyediakan laporan.

Fokus utama sistem:

```txt
Catat transaksi dengan rapi
Hitung laba bersih pesanan tanpa double counting
Pantau kas masuk dan kas keluar
Pantau piutang pelanggan
Pantau absensi dan gaji mingguan
Export laporan Excel
```

Jika ada instruksi baru dari user yang bertentangan dengan dokumen ini, ikuti instruksi terbaru user dan perbarui AGENT.md agar tetap konsisten.
