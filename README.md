# Mebel Management

Mebel Management adalah sistem operasional dan keuangan untuk usaha mebel custom. Aplikasi ini membantu owner mencatat pesanan, pembayaran, piutang, pembelian bahan, absensi, lembur, gaji mingguan, dashboard bisnis, dan laporan Excel dalam satu sistem.

## Fitur Utama

### Pesanan Penjualan

- Membuat pesanan penjualan dengan banyak item dalam satu transaksi.
- Mencatat harga jual per item.
- Mencatat HPP atau biaya pesanan secara manual per item.
- Mengubah status pesanan: `Diproses`, `Diambil/Dikirim`, `Selesai`.
- Menampilkan status pembayaran otomatis: `Belum Bayar`, `DP`, `Cicilan`, `Lunas`, `Lebih Bayar`.
- Upload foto nota penjualan.

### Pembayaran

- Mencatat pembayaran awal saat membuat pesanan.
- Mencatat pembayaran tambahan seperti DP, cicilan, dan pelunasan.
- Validasi nominal pembayaran agar tidak melebihi sisa piutang.
- Upload bukti pembayaran.
- Rekap riwayat pembayaran seluruh pesanan.

### Piutang Otomatis

- Piutang dihitung otomatis dari total jual dikurangi total pembayaran.
- Pesanan lunas tidak menampilkan form tambah pembayaran.
- Daftar piutang membantu owner memantau pelanggan yang masih memiliki tagihan.

### Pembelian

- Membuat transaksi pembelian dengan banyak item.
- Setiap item pembelian memiliki kategori sendiri.
- Upload nota pembelian.
- Mendukung pencatatan bahan baku, bahan finishing, alat kerja, operasional, dan kategori lain.

### Absensi Harian dan Lembur

- Mencatat absensi karyawan harian.
- Status absensi: `Hadir`, `Izin`, `Tidak Hadir`.
- Mencatat lembur dengan durasi dan nominal.
- Cocok untuk operasional harian bengkel produksi.

### Gaji Mingguan Manual

- Membuat rekap gaji mingguan.
- Nominal gaji dapat disesuaikan manual per karyawan.
- Mendukung status payroll: `Draft`, `Dibayar`, `Batal`.
- Detail payroll menampilkan item gaji per karyawan.

### Dashboard

- Memisahkan laba pesanan dan arus kas.
- Laba pesanan dihitung dari total penjualan dikurangi HPP manual.
- Arus kas dihitung dari kas masuk pembayaran pelanggan dan kas keluar pembelian serta gaji.
- Menampilkan ringkasan piutang dan pesanan terbaru.

### Laporan Excel

- Export laporan penjualan.
- Export laporan pembelian.
- Export laporan gaji mingguan.
- Export laporan piutang.
- Export laporan arus kas.
- Mendukung filter periode bulanan dan rentang tanggal.

### Role Admin dan Staff Absensi

- Admin memiliki akses penuh ke fitur operasional, keuangan, laporan, master data, dan pengaturan user.
- Staff Absensi dibatasi untuk kebutuhan operasional tertentu seperti absensi dan lembur.

## Tech Stack

| Teknologi | Versi | Keterangan |
| --- | --- | --- |
| Next.js App Router | 16.2.6 | Framework utama aplikasi |
| React | 19.2.4 | Library UI |
| TypeScript | ^5 | Bahasa pemrograman dengan type safety |
| Supabase JS | ^2.106.2 | Database, Auth, Storage, dan server client |
| Supabase SSR | ^0.10.3 | Integrasi Supabase dengan Next.js SSR |
| Tailwind CSS | ^4 | Styling utility-first |
| shadcn/ui | ^4.8.0 | Komponen UI berbasis Radix dan Tailwind |
| React Hook Form | ^7.76.1 | Form state dan field array |
| Zod | ^4.4.3 | Validasi schema |
| TanStack Table | ^8.21.3 | Fondasi tabel data |
| date-fns | ^4.3.0 | Format dan kalkulasi tanggal |
| @e965/xlsx | ^0.20.3 | Export file Excel compatible xlsx |
| lucide-react | ^1.16.0 | Icon UI |

## Prasyarat

- Node.js minimal `20.9.0`.
- npm atau yarn. Project ini menggunakan contoh perintah npm.
- Akun Supabase dan project Supabase aktif.
- Akses ke Supabase Dashboard untuk mengambil URL, publishable key, service role key, dan menjalankan migration.

## Cara Instalasi

### 1. Clone repo

```bash
git clone <url-repository>
cd Mebel-Management
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

Buat file `.env.local` di root project.

```bash
cp .env.example .env.local
```

Isi variable berikut:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Keterangan singkat:

- `NEXT_PUBLIC_SUPABASE_URL`: URL project Supabase.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: key publik untuk client dan SSR.
- `SUPABASE_SERVICE_ROLE_KEY`: key server untuk operasi admin seperti pengaturan user dan seed data.

Jangan commit `.env.local` ke repository.

### 4. Setup Supabase

Jalankan migration ke database Supabase.

```bash
npx supabase db push
```

Migration project sudah mencakup:

- Tabel profil dan permission.
- Master data: produk, pelanggan, supplier, karyawan, kategori pembelian.
- Pesanan penjualan, pembayaran, pembelian, absensi, lembur, payroll.
- RLS policies.
- Storage bucket `transaction-files` untuk nota dan bukti pembayaran.
- Index dan hardening RLS.

Jika bucket belum terbentuk, pastikan migration storage dijalankan. Bucket yang digunakan:

```text
transaction-files
```

### 5. Jalankan development server

```bash
npm run dev
```

Buka aplikasi di:

```text
http://localhost:3000
```

## Struktur Folder Project

```text
Mebel-Management/
├── app/                    # Route Next.js App Router, layout, halaman, loading, error
├── components/             # Komponen UI reusable per domain fitur
├── hooks/                  # Custom React hooks
├── lib/                    # Helper, constants, formatter, validation, Supabase client
├── public/                 # Asset publik
├── server/                 # Server actions, query database, storage helper
├── supabase/               # Migration SQL dan seed data development
├── types/                  # TypeScript type untuk entity, role, status, form
├── AGENT.md                # Aturan kerja AI agent untuk project
├── AGENTS.md               # Instruksi tambahan agent di workspace
├── DESIGN.md               # Prinsip desain UI dan UX aplikasi
├── PLAN.md                 # Rencana pengerjaan bertahap
├── package.json            # Script dan dependency project
└── README.md               # Dokumentasi project
```

## Environment Variables

| Nama variable | Keterangan | Contoh nilai |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL project Supabase. Digunakan client dan server. | `https://twrbleqrwomagspquqci.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key Supabase untuk akses aplikasi. | `sb_publishable_xxx` |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key untuk operasi server admin. Jangan expose ke client. | `sb_secret_xxx` |

## Seed Data Dummy

Seed data dummy digunakan untuk development dan testing manual.

```bash
npm run seed
```

Script seed akan membuat data dummy untuk:

- Produk.
- Pelanggan.
- Supplier.
- Karyawan.
- Pesanan penjualan dan item.
- Pembayaran.
- Pembelian dan item.
- Absensi.
- Lembur.
- Gaji mingguan.

Seed menggunakan `upsert`, sehingga dapat dijalankan ulang tanpa error duplikat untuk data yang sama.

## Role dan Hak Akses

| Fitur | Admin | Staff Absensi |
| --- | --- | --- |
| Dashboard keuangan | Ya | Tidak |
| Pesanan penjualan | Lihat dan kelola | Lihat |
| Pembayaran dan pelunasan | Lihat dan kelola | Tidak |
| Piutang | Lihat | Tidak |
| Pembelian | Lihat dan kelola | Lihat |
| Absensi | Lihat dan kelola | Kelola |
| Lembur | Lihat dan kelola | Kelola |
| Gaji mingguan | Lihat dan kelola | Tidak |
| Laporan Excel | Lihat dan export | Tidak |
| Master data | Lihat dan kelola | Lihat |
| Pengaturan user | Kelola | Tidak |
| Laba dan HPP pesanan | Lihat | Tidak |

## Panduan Singkat Penggunaan untuk Owner

1. Masuk ke aplikasi menggunakan akun Admin.
2. Lengkapi master data seperti produk, pelanggan, supplier, karyawan, dan kategori pembelian.
3. Buka menu `Pesanan Penjualan`, lalu buat pesanan baru dengan item, harga jual, dan HPP manual.
4. Isi nominal `Dibayar Sekarang` jika pelanggan membayar DP saat pesanan dibuat.
5. Pantau status pesanan dari detail pesanan, lalu ubah status menjadi `Diambil/Dikirim` atau `Selesai` jika proses sudah selesai.
6. Jika pelanggan melakukan pembayaran tambahan, buka detail pesanan dan catat pembayaran sampai status pembayaran menjadi `Lunas`.
7. Gunakan menu `Dashboard`, `Piutang`, dan `Laporan` untuk memantau laba, arus kas, tagihan pelanggan, dan export data ke Excel.

## Script Project

| Script | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan development server |
| `npm run build` | Build production |
| `npm run start` | Menjalankan build production |
| `npm run lint` | Menjalankan ESLint |
| `npm run typecheck` | Mengecek TypeScript tanpa emit |
| `npm run seed` | Menjalankan seed data dummy |
