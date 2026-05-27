# PLAN.md

Rencana kerja bertahap untuk membangun sistem operasional dan keuangan usaha mebel sesuai `AGENT.md` dan `DESIGN.md`.

Dokumen ini menjadi pegangan implementasi agar pekerjaan berjalan urut, terukur, dan tidak keluar dari scope MVP.

---

## 1. Prinsip Eksekusi

1. Ikuti aturan bisnis di `AGENT.md`.
2. Ikuti standar UI, layout, dan export Excel di `DESIGN.md`.
3. Kerjakan fitur secara bertahap dari fondasi ke modul bisnis.
4. Jangan menambahkan fitur di luar MVP tanpa instruksi user.
5. Jaga pemisahan antara Laba Bersih Pesanan dan Arus Kas.
6. Terapkan permission di UI dan server layer.
7. Gunakan helper terpusat untuk semua perhitungan penting.
8. Pastikan setiap fitur memiliki loading state, empty state, error state, dan validasi.

---

## 2. Fase 0 - Pemeriksaan Awal Project

Tujuan: memahami kondisi repository sebelum implementasi.

Checklist:

- [x] Cek struktur folder existing.
- [x] Cek package manager yang digunakan.
- [x] Cek apakah Next.js sudah terpasang.
- [x] Cek konfigurasi TypeScript.
- [x] Cek konfigurasi Tailwind CSS.
- [x] Cek apakah shadcn/ui sudah tersedia.
- [x] Cek konfigurasi Supabase.
- [x] Catat gap antara kondisi project dan target di `AGENT.md`.

Output:

- Ringkasan kondisi awal project.
- Daftar setup yang perlu dibuat atau diperbaiki.

Catatan hasil:

- Kondisi awal hanya berisi dokumen `AGENT.md`, `DESIGN.md`, dan `PLAN.md`.
- Belum ada repository Git di root project.
- Belum ada package manager, Next.js, TypeScript, Tailwind CSS, shadcn/ui, atau konfigurasi Supabase.
- Setup fondasi dilakukan menggunakan npm.

---

## 3. Fase 1 - Setup Fondasi Aplikasi

Tujuan: menyiapkan fondasi teknis sesuai stack wajib.

Checklist:

- [x] Setup Next.js App Router.
- [x] Setup TypeScript strict mode.
- [x] Setup Tailwind CSS.
- [x] Setup shadcn/ui.
- [x] Setup lucide-react.
- [x] Setup React Hook Form.
- [x] Setup Zod.
- [x] Setup TanStack Table.
- [x] Setup date-fns.
- [x] Setup Excel writer kompatibel SheetJS.
- [x] Buat struktur folder dasar:
  - [x] `app/`
  - [x] `components/`
  - [x] `lib/`
  - [x] `server/`
  - [x] `types/`
  - [x] `supabase/migrations/`

Output:

- Aplikasi Next.js bisa dijalankan.
- Struktur folder sesuai arah `AGENT.md`.

Catatan hasil:

- Next.js App Router dibuat dengan npm.
- Dependency wajib fondasi sudah terpasang.
- `shadcn/ui` sudah diinisialisasi dengan Radix.
- Font dan token warna dasar sudah diarahkan ke standar `DESIGN.md`.
- Verifikasi `npm run lint` dan `npm run build` berhasil.
- Verifikasi HTTP lokal ke `http://localhost:3000` berhasil dengan status 200.
- `npm audit` masih melaporkan vulnerability upstream pada `next`/PostCSS; paket `xlsx` lama sudah diganti ke `@e965/xlsx` pada Fase 16.

---

## 4. Fase 2 - Design System dan Layout Dasar

Tujuan: menyiapkan tampilan dasar sesuai `DESIGN.md`.

Checklist:

- [x] Tambahkan CSS variables warna di `globals.css`.
- [x] Import font Plus Jakarta Sans dan DM Mono.
- [x] Setup base typography.
- [x] Buat layout dashboard.
- [x] Buat sidebar desktop.
- [x] Buat sidebar mobile menggunakan Sheet.
- [x] Buat header bar.
- [x] Buat komponen navigasi utama.
- [x] Buat wrapper halaman dengan spacing konsisten.
- [x] Pastikan layout responsif mulai lebar 375px.

Output:

- Layout utama siap digunakan semua halaman dashboard.
- Navigasi utama tersedia sesuai menu di `AGENT.md`.

Catatan hasil:

- Layout dashboard memakai sidebar desktop 240px, header 64px, dan drawer mobile.
- Navigasi utama sudah tersedia untuk Dashboard, transaksi, absensi, laporan, master data, dan pengaturan user.
- Halaman placeholder dibuat agar menu utama tidak mengarah ke route kosong.
- Komponen tombol dan input disesuaikan ke ukuran minimum `DESIGN.md`.

---

## 5. Fase 3 - Supabase, Auth, dan Permission

Tujuan: menyiapkan koneksi Supabase, login, profile, role, dan kontrol akses.

Checklist:

- [x] Setup environment variable Supabase.
- [x] Buat Supabase client untuk browser.
- [x] Buat Supabase client untuk server.
- [x] Buat helper auth session.
- [x] Buat tabel `profiles`.
- [x] Buat konstanta role:
  - [x] `admin`
  - [x] `attendance_staff`
- [x] Buat permission map terpusat.
- [x] Buat middleware atau guard halaman.
- [x] Buat halaman login.
- [x] Buat flow logout.
- [x] Terapkan akses dasar Admin dan Staff Absensi.

Output:

- User bisa login.
- Role user terbaca dari profile.
- Akses halaman mulai dibatasi.

Catatan hasil:

- Supabase SSR memakai `@supabase/ssr` dengan browser client, server client, dan `proxy.ts`.
- `.env.local` sudah berisi project URL dan publishable key Supabase.
- Migration `create_profiles` sudah diterapkan ke project Supabase.
- Tabel `public.profiles` memiliki RLS aktif dan role default `attendance_staff`.
- Login password dan logout server action sudah tersedia.
- Dashboard route terlindungi dan redirect ke `/login` saat belum ada session.
- Function lama `public.rls_auto_enable()` sudah diamankan pada hardening dengan revoke akses publik.

---

## 6. Fase 4 - Migration Database Awal

Tujuan: membuat skema database MVP.

Checklist:

- [x] Migration `profiles`.
- [x] Migration master data:
  - [x] `products`
  - [x] `customers`
  - [x] `suppliers`
  - [x] `employees`
  - [x] `purchase_categories`
- [x] Migration sales:
  - [x] `sales`
  - [x] `sales_items`
  - [x] `sales_payments`
- [x] Migration purchases:
  - [x] `purchases`
  - [x] `purchase_items`
- [x] Migration attendance dan payroll:
  - [x] `attendance_records`
  - [x] `overtime_records`
  - [x] `weekly_payrolls`
  - [x] `weekly_payroll_items`
- [x] Tambahkan `created_at` dan `updated_at` di semua tabel.
- [x] Tambahkan `is_active` pada master data.
- [x] Tambahkan constraint penting untuk nilai non-negatif.
- [x] Siapkan RLS policy sesuai role.

Output:

- Database MVP siap digunakan.
- Struktur mengikuti naming convention snake_case.

Catatan hasil:

- Total 15 tabel public tersedia dan semua RLS aktif.
- `purchase_categories` sudah di-seed dengan 8 kategori wajib.
- Policy RLS dasar:
  - Admin dapat insert, update, delete semua modul.
  - User authenticated dapat melihat master data, sales, purchases, attendance, dan overtime sesuai kebutuhan awal.
  - Staff Absensi dapat membuat absensi dan lembur.
  - Weekly payroll hanya dapat dilihat/dikelola Admin.
- GRANT eksplisit untuk role `authenticated` sudah dibuat karena Supabase tidak selalu mengekspos tabel baru otomatis ke Data API.
- Advisor security tidak lagi melaporkan akses publik ke `public.rls_auto_enable()` setelah hardening.
- Advisor performance hanya melaporkan unused index, wajar karena tabel baru belum memiliki traffic query.

---

## 7. Fase 5 - Types, Constants, Validations, dan Calculations

Tujuan: menyiapkan pondasi logic agar tidak duplikatif.

Checklist:

- [x] Buat type entity utama di `types/`.
- [x] Buat constants untuk role, status, kategori, dan metode bayar.
- [x] Buat Zod schema untuk master data.
- [x] Buat Zod schema untuk penjualan.
- [x] Buat Zod schema untuk pembayaran.
- [x] Buat Zod schema untuk pembelian.
- [x] Buat Zod schema untuk absensi.
- [x] Buat Zod schema untuk lembur.
- [x] Buat Zod schema untuk gaji mingguan.
- [x] Buat helper format Rupiah.
- [x] Buat helper format tanggal Indonesia.
- [x] Buat helper perhitungan:
  - [x] `calculateSalesItemTotal`
  - [x] `calculateSalesItemProfit`
  - [x] `calculateSalesSummary`
  - [x] `calculatePaymentSummary`
  - [x] `getPaymentStatus`
  - [x] `getWeekRange`

Output:

- Logic perhitungan dan validasi terpusat.
- Komponen UI tidak menyimpan business logic penting.

Catatan hasil:

- Entity types dan Supabase `Database` type diperluas sesuai tabel MVP.
- Constants status, metode pembayaran, kategori pembelian, dan upload file dibuat terpusat.
- Zod schema dipisah per domain: master data, sales, payments, purchases, attendance, overtime, dan payroll.
- Helper format Rupiah, tanggal Indonesia, periode mingguan, sales summary, payment summary, status pembayaran, margin, dan selisih kas sudah tersedia.

---

## 8. Fase 6 - Komponen UI Reusable

Tujuan: membuat komponen dasar yang dipakai lintas modul.

Checklist:

- [x] Button variants sesuai desain.
- [x] Page header dan breadcrumb.
- [x] Metric card.
- [x] Status badge.
- [x] Data table wrapper.
- [x] Filter bar.
- [x] Empty state.
- [x] Error state.
- [x] Loading skeleton.
- [x] Delete confirmation dialog.
- [x] Upload file component.
- [x] Toast styling.
- [x] Currency cell.
- [x] Date cell.

Output:

- Komponen reusable siap dipakai di semua modul.
- Tampilan konsisten dengan `DESIGN.md`.

Catatan hasil:

- Komponen reusable aplikasi dibuat di `components/common`, `components/tables`, dan `components/forms`.
- Primitive shadcn tambahan sudah tersedia untuk tabel, badge, skeleton, dropdown, select, textarea, dan table UI.
- Dashboard awal sudah memakai `PageHeader` dan `MetricCard`.
- `npm run lint` dan `npm run build` berhasil.

---

## 9. Fase 7 - Master Data

Tujuan: membuat CRUD master data sebagai dasar transaksi.

Checklist:

- [x] Produk.
- [x] Pelanggan.
- [x] Supplier.
- [x] Karyawan.
- [x] Kategori pembelian.
- [x] Soft disable menggunakan `is_active`.
- [x] Validasi form menggunakan Zod.
- [x] Tabel dengan search, filter aktif, loading, empty, dan error state.
- [x] Permission:
  - [x] Admin bisa CRUD.
  - [x] Staff Absensi hanya bisa melihat.

Output:

- Master data siap digunakan oleh modul transaksi.

Catatan hasil:

- Master data tersedia untuk produk, pelanggan, supplier, karyawan, dan kategori pembelian.
- Semua form memakai Server Actions dan validasi Zod.
- Aksi hapus master data dibuat sebagai soft-disable `is_active = false`, bukan delete fisik.
- Search dan filter status tersedia melalui query string `q` dan `status`.
- Admin melihat form dan aksi kelola; Staff Absensi hanya melihat tabel.

---

## 10. Fase 8 - Pesanan Penjualan

Tujuan: membuat modul pesanan penjualan dengan banyak item.

Checklist:

- [x] Halaman list pesanan.
- [x] Halaman tambah pesanan.
- [x] Halaman edit pesanan.
- [x] Halaman detail pesanan.
- [x] Form header pesanan.
- [x] Tabel item penjualan dinamis.
- [x] Input qty, harga jual per unit, dan total biaya pesanan.
- [x] Hitung total jual otomatis.
- [x] Hitung laba bersih pesanan otomatis.
- [x] Status pesanan terpisah dari status pembayaran.
- [x] Upload foto nota utama.
- [x] Permission:
  - [x] Admin bisa CRUD.
  - [x] Staff Absensi hanya bisa melihat tanpa laba dan total biaya pesanan.

Output:

- Pesanan penjualan bisa dicatat lengkap.
- Perhitungan laba mengikuti aturan anti double counting.

Catatan hasil:

- Pesanan penjualan memiliki list, tambah, detail, dan edit.
- Form item dinamis menghitung total jual, biaya pesanan, laba, margin, pembayaran, dan sisa piutang awal.
- Server Actions pesanan dilindungi permission `manage_sales`.
- Detail pesanan menyembunyikan biaya pesanan dan laba untuk role tanpa `view_order_profit`.
- Upload nota utama sudah diaktifkan melalui bucket `transaction-files`, path `sales/{sale_id}/nota.{ext}`, dan preview signed URL.

---

## 11. Fase 9 - Pembayaran dan Piutang

Tujuan: membuat pembayaran multi tahap dan piutang otomatis.

Checklist:

- [x] Simpan pembayaran di `sales_payments`.
- [x] Satu pesanan bisa memiliki banyak pembayaran.
- [x] Form tambah pembayaran.
- [x] Riwayat pembayaran pada detail pesanan.
- [x] Upload bukti pembayaran.
- [x] Hitung total dibayar.
- [x] Hitung sisa piutang.
- [x] Hitung status pembayaran otomatis:
  - [x] Belum Bayar
  - [x] DP
  - [x] Cicilan
  - [x] Lunas
  - [x] Lebih Bayar
- [x] Halaman list pembayaran.
- [x] Halaman piutang.
- [x] Urutkan piutang aktif dari sisa terbesar.
- [x] Permission:
  - [x] Admin bisa kelola pembayaran.
  - [x] Staff Absensi tidak bisa mengubah pembayaran.

Output:

- Piutang pelanggan otomatis terbaca dari pembayaran.
- Status pembayaran tidak diinput manual.

Catatan hasil:

- Pembayaran disimpan ke `sales_payments` melalui Server Action dengan permission `manage_payments`.
- Detail pesanan menampilkan status pembayaran otomatis, riwayat pembayaran, dan form tambah pembayaran untuk Admin.
- Halaman `/payments` menampilkan semua riwayat pembayaran pelanggan.
- Halaman `/receivables` menampilkan piutang aktif dan diurutkan dari sisa terbesar.
- Staff Absensi dapat melihat data sesuai RLS/UI, tetapi tidak melihat form tambah pembayaran.
- Upload bukti pembayaran sudah diaktifkan melalui bucket `transaction-files`, path `payments/{payment_id}/bukti.{ext}`, dan preview signed URL.

---

## 12. Fase 10 - Pembelian

Tujuan: membuat modul pembelian dengan header dan detail item.

Checklist:

- [x] Halaman list pembelian.
- [x] Halaman tambah pembelian.
- [x] Halaman edit pembelian.
- [x] Halaman detail pembelian.
- [x] Form header pembelian.
- [x] Tabel item pembelian dinamis.
- [x] Category wajib di detail item.
- [x] Hitung total pembelian otomatis.
- [x] Upload foto nota atau bukti transaksi.
- [x] Permission:
  - [x] Admin bisa CRUD.
  - [x] Staff Absensi hanya bisa melihat.

Output:

- Pembelian bahan, alat, dan operasional tercatat dalam satu modul.

Catatan hasil:

- Pembelian memiliki halaman list, tambah, detail, edit, dan hapus.
- Detail item pembelian memakai kategori wajib per baris dan total dihitung dari qty x harga.
- Server Actions pembelian dilindungi permission `manage_purchases`.
- Staff Absensi hanya melihat data sesuai RLS/UI dan tidak mendapat tombol kelola.
- Upload nota pembelian sudah diaktifkan melalui bucket `transaction-files`, path `purchases/{purchase_id}/nota.{ext}`, dan preview signed URL.

---

## 13. Fase 11 - Absensi dan Lembur

Tujuan: membuat pencatatan kehadiran dan lembur harian.

Checklist:

- [x] Halaman absensi.
- [x] Form absensi harian.
- [x] Status absensi:
  - [x] Hadir
  - [x] Izin
  - [x] Tidak Hadir
- [x] Halaman lembur.
- [x] Form lembur harian.
- [x] Input durasi lembur.
- [x] Input nominal lembur manual.
- [x] Rekap absensi sederhana.
- [x] Permission:
  - [x] Admin bisa CRUD.
  - [x] Staff Absensi bisa create absensi dan create lembur.

Output:

- Kehadiran dan lembur bisa dicatat harian.

Catatan hasil:

- Absensi dan lembur memiliki halaman list, form tambah, edit Admin, dan hapus Admin.
- Staff Absensi dapat membuat absensi dan lembur, tetapi tidak mendapat aksi edit/hapus.
- Rekap sederhana tersedia sebagai tabel daftar absensi dan lembur terbaru dengan nama karyawan.
- Data karyawan form hanya mengambil karyawan aktif dari master data.

---

## 14. Fase 12 - Gaji Mingguan

Tujuan: membuat modul gaji mingguan manual.

Checklist:

- [x] Halaman list gaji mingguan.
- [x] Halaman buat periode gaji.
- [x] Periode Senin sampai Minggu.
- [x] Item gaji per karyawan.
- [x] Tampilkan rekap hadir.
- [x] Tampilkan rekap lembur.
- [x] Input gaji manual.
- [x] Input bonus.
- [x] Input potongan.
- [x] Input uang lembur.
- [x] Hitung total gaji.
- [x] Status gaji:
  - [x] Draft
  - [x] Dibayar
  - [x] Batal
- [x] Permission:
  - [x] Admin bisa kelola.
  - [x] Staff Absensi tidak bisa mengubah.

Output:

- Gaji mingguan bisa dicatat manual dengan bantuan rekap absensi dan lembur.

Catatan hasil:

- Gaji mingguan memiliki halaman list, buat periode, detail, edit, dan hapus.
- Periode default mengikuti minggu berjalan Senin sampai Minggu.
- Form gaji mengambil karyawan aktif dan menghitung rekap hadir serta lembur dari periode.
- Gaji pokok, uang lembur, bonus, dan potongan tetap diinput manual per karyawan.
- Total gaji dihitung dari gaji pokok + uang lembur + bonus - potongan.
- Status `Draft`, `Dibayar`, dan `Batal` tersedia; `paid_at` otomatis terisi saat status `Dibayar`.
- Modul payroll dibatasi untuk Admin melalui UI, Server Actions, dan RLS.

---

## 15. Fase 13 - Dashboard

Tujuan: membuat dashboard ringkasan operasional dan keuangan.

Checklist:

- [x] Seksi Laba Pesanan bulan ini.
- [x] Card Total Penjualan.
- [x] Card Total Biaya Pesanan.
- [x] Card Laba Bersih Pesanan.
- [x] Card Margin Laba.
- [x] Card Jumlah Pesanan.
- [x] Card Pesanan belum lunas.
- [x] Card Total Piutang Pelanggan.
- [x] Seksi Arus Kas bulan ini.
- [x] Card Kas Masuk.
- [x] Card Kas Keluar.
- [x] Card Selisih Kas.
- [x] Card Pembelian bulan ini.
- [x] Card Gaji minggu ini.
- [x] Card Total pembayaran pelanggan.
- [x] Tabel Pesanan Terbaru.
- [x] Tabel Piutang Menunggu.
- [x] Pastikan Laba Pesanan dan Arus Kas tidak tercampur.

Output:

- Dashboard memberi ringkasan jelas tanpa double counting.

Catatan hasil:

- Dashboard Admin menampilkan seksi Laba Pesanan dan Arus Kas secara terpisah.
- Laba pesanan dihitung dari total penjualan bulan ini dikurangi total biaya pesanan bulan ini.
- Arus kas dihitung dari pembayaran pelanggan, pembelian, dan payroll dibayar tanpa mengurangi laba pesanan.
- Dashboard menampilkan pesanan terbaru dan piutang menunggu.
- Staff Absensi tidak mendapat akses dashboard finansial penuh.

---

## 16. Fase 14 - Supabase Storage Upload

Tujuan: menyiapkan upload foto dan bukti transaksi.

Checklist:

- [x] Setup bucket Supabase Storage.
- [x] Validasi format file JPG, JPEG, PNG, dan PDF.
- [x] Validasi ukuran maksimal file.
- [x] Upload nota penjualan ke `sales/{sale_id}/nota.{ext}`.
- [x] Upload bukti pembayaran ke `payments/{payment_id}/bukti.{ext}`.
- [x] Upload nota pembelian ke `purchases/{purchase_id}/nota.{ext}`.
- [x] Simpan path file di database.
- [x] Tampilkan preview file.
- [x] Buat fitur hapus atau replace file jika diperlukan.

Output:

- Bukti transaksi tersimpan rapi di Supabase Storage.

Catatan hasil:

- Bucket private `transaction-files` dibuat dengan limit 5 MB dan MIME JPG, JPEG, PNG, serta PDF.
- Policy Storage mengizinkan user authenticated membaca file, sedangkan upload, update, dan delete dibatasi role Admin.
- Form penjualan, pembayaran, dan pembelian sudah menerima upload file dan menyimpan path ke kolom transaksi terkait.
- Preview file memakai signed URL dari server, sehingga bucket tetap private.
- Replace file didukung melalui upload `upsert` ke path transaksi yang sama.

---

## 17. Fase 15 - Laporan dan Export Excel

Tujuan: membuat export Excel sesuai template `DESIGN.md`.

Checklist:

- [x] Buat helper style Excel.
- [x] Buat sheet utama dengan judul, subtitle, header, data, dan total.
- [x] Buat sheet Info.
- [x] Format tanggal sebagai `DD/MM/YYYY`.
- [x] Format uang sebagai angka, bukan teks.
- [x] Frozen row header.
- [x] Export Laporan Penjualan.
- [x] Export Laporan Pembelian.
- [x] Export Laporan Gaji Mingguan.
- [x] Export Laporan Piutang.
- [x] Export Laporan Arus Kas.
- [x] Terapkan permission export hanya untuk Admin.

Output:

- Semua laporan MVP bisa diekspor ke Excel dengan format konsisten.

Catatan hasil:

- Halaman `/reports` menampilkan daftar export Excel untuk Admin.
- Route `/reports/export/[type]` menghasilkan file `.xlsx` untuk penjualan, pembelian, gaji mingguan, piutang, dan arus kas.
- Workbook memiliki sheet `Data` dan `Info`, header, autofilter, frozen header, serta baris total numerik.
- Tanggal laporan diformat `DD/MM/YYYY`; nominal uang dikirim sebagai angka.
- Permission export dijaga dengan permission `export_financial_reports`.

---

## 18. Fase 16 - Hardening, QA, dan Verifikasi

Tujuan: memastikan aplikasi stabil, aman, dan sesuai dokumen.

Checklist:

- [x] Jalankan typecheck.
- [x] Jalankan lint.
- [x] Jalankan build.
- [ ] Uji login Admin.
- [ ] Uji login Staff Absensi.
- [x] Uji permission UI.
- [x] Uji permission server action/API.
- [ ] Uji alur pesanan sampai pembayaran lunas.
- [ ] Uji pembayaran lebih bayar.
- [ ] Uji piutang aktif.
- [ ] Uji pembelian.
- [ ] Uji absensi dan lembur.
- [ ] Uji gaji mingguan.
- [ ] Uji dashboard.
- [ ] Uji upload file.
- [ ] Uji export Excel.
- [x] Cek tidak ada emoji dalam kode.
- [x] Cek tidak ada file melebihi 150 baris.
- [x] Cek komponen React tidak melebihi 100 baris tanpa dipecah.
- [x] Cek tidak ada penggunaan `any` sembarangan.

Output:

- Aplikasi siap dipakai untuk MVP.
- Daftar risiko atau sisa pekerjaan terdokumentasi.

Catatan hasil:

- `npm run typecheck`, `npm run lint`, dan `npm run build` berhasil.
- Route public `/login` berhasil dibuka; route protected redirect ke `/login` saat belum ada session.
- Sidebar dan route halaman sudah difilter berdasarkan permission role: Staff Absensi tidak mendapat Pembayaran, Piutang, Gaji Mingguan, Laporan, atau Pengaturan User.
- Scan Server Actions dan route export memastikan mutasi memakai `requirePermission` atau guard profile/permission.
- Semua 15 tabel public MVP terverifikasi RLS aktif.
- Bucket Storage `transaction-files` terverifikasi private, limit 5 MB, MIME JPG/JPEG/PNG/PDF, serta policy SELECT/INSERT/UPDATE/DELETE tersedia.
- High vulnerability dari paket `xlsx` dihapus dengan mengganti dependency ke `@e965/xlsx` dan import export Excel tetap memakai API SheetJS.
- Cek modularitas berhasil: tidak ada file kode utama di atas 150 baris, tidak ada komponen non-UI di atas 100 baris, tidak ada emoji, dan tidak ada penggunaan `any` sembarangan di kode utama.
- Role Admin dan Staff Absensi sudah ada di `profiles`, tetapi E2E login Staff dan flow data transaksi belum ditandai selesai karena belum diuji langsung dengan kredensial Staff di browser.
- Pengaturan User tersedia untuk Admin, menyimpan email profile, mengubah role, dan mencegah aplikasi kehilangan Admin terakhir.
- Supabase advisor security tersisa hanya `auth_leaked_password_protection`, yang perlu diaktifkan dari konfigurasi Auth Supabase.
- `npm audit` masih menyisakan vulnerability moderate pada dependency internal `next`/PostCSS. Versi `next` terbaru yang tersedia saat verifikasi masih `16.2.6`, dan `npm audit fix --force` tidak dijalankan karena menyarankan perubahan breaking ke versi Next lama.
- `npm install` menampilkan warning engine karena Node lokal `v22.11.0`, sementara beberapa dependency tooling meminta Node minimal `22.13.0` atau varian lain yang lebih baru.

---

## 19. Urutan Prioritas Implementasi Ringkas

1. Pemeriksaan awal repository.
2. Setup fondasi Next.js dan dependency.
3. Setup design system dan layout.
4. Setup Supabase, auth, role, dan permission.
5. Buat migration database.
6. Buat helper types, constants, validations, dan calculations.
7. Buat komponen UI reusable.
8. Buat master data.
9. Buat pesanan penjualan.
10. Buat pembayaran dan piutang.
11. Buat pembelian.
12. Buat absensi dan lembur.
13. Buat gaji mingguan.
14. Buat dashboard.
15. Buat upload file.
16. Buat export Excel.
17. QA, hardening, dan verifikasi.

---

## 20. Definisi Selesai Project MVP

Project MVP dianggap selesai jika:

1. Semua fitur wajib di `AGENT.md` tersedia.
2. UI mengikuti `DESIGN.md`.
3. Role Admin dan Staff Absensi berjalan di UI dan server layer.
4. Perhitungan laba dan arus kas benar serta terpisah.
5. Pembayaran multi tahap dan piutang otomatis berjalan.
6. Upload bukti transaksi berjalan.
7. Export Excel tersedia untuk laporan wajib.
8. TypeScript, lint, dan build tidak error.
9. Tidak ada pelanggaran larangan utama di `AGENT.md`.
10. Dokumentasi implementasi tetap konsisten dengan perubahan terbaru.
