# DESIGN.md

Panduan ini mengatur tampilan, komponen UI, dan template Excel untuk sistem operasional usaha mebel. Agent wajib membaca dokumen ini bersama AGENT.md sebelum membuat atau mengubah komponen, halaman, atau file export.

---

## 1. Identitas Visual

### 1.1 Palet Warna

Gunakan CSS variables berikut di `globals.css`. Sistem menggunakan tema terang (light) sebagai default.

```css
:root {
  --background:        #F8F7F4;
  --surface:           #FFFFFF;
  --surface-muted:     #F1EFE9;
  --border:            #E2DDD6;
  --border-strong:     #C8C0B4;

  --primary:           #1A3C2E;
  --primary-hover:     #14302400;
  --primary-foreground:#FFFFFF;

  --accent:            #C8873A;
  --accent-hover:      #B07530;
  --accent-foreground: #FFFFFF;

  --text-primary:      #1C1917;
  --text-secondary:    #6B6560;
  --text-muted:        #9C9590;
  --text-inverse:      #FFFFFF;

  --success:           #2D6A4F;
  --success-bg:        #D8F3DC;
  --warning:           #B45309;
  --warning-bg:        #FEF3C7;
  --danger:            #991B1B;
  --danger-bg:         #FEE2E2;
  --info:              #1E40AF;
  --info-bg:           #DBEAFE;

  --radius-sm:         6px;
  --radius-md:         10px;
  --radius-lg:         14px;
  --radius-xl:         20px;

  --shadow-sm:  0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
  --shadow-md:  0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04);
  --shadow-lg:  0 8px 24px rgba(0,0,0,0.10), 0 4px 8px rgba(0,0,0,0.06);
}
```

Makna warna:

- Hijau tua (primary): elemen utama, sidebar, tombol aksi utama
- Cokelat keemasan (accent): tombol sekunder, highlight, badge
- Krem (background): latar halaman
- Putih (surface): card, form, tabel

### 1.2 Tipografi

```css
/* Di globals.css */
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

body {
  font-family: 'Plus Jakarta Sans', sans-serif;
}

code, .font-mono {
  font-family: 'DM Mono', monospace;
}
```

Skala tipografi:

| Elemen | Class Tailwind |
|---|---|
| Judul halaman | `text-2xl font-bold text-[--text-primary]` |
| Subjudul / label seksi | `text-sm font-semibold text-[--text-secondary] uppercase tracking-wider` |
| Body teks | `text-sm font-normal text-[--text-primary]` |
| Teks muted | `text-xs text-[--text-muted]` |
| Angka uang besar | `text-2xl font-bold font-mono` |
| Angka uang kecil | `text-sm font-medium font-mono` |

---

## 2. Layout dan Sidebar

### 2.1 Struktur Layout

```
+---------------------------+
|  Sidebar (240px fixed)    |
|                           |  +----------------------------+
|  Logo                     |  |  Header bar (64px)         |
|  ----------------------   |  |  Judul halaman + aksi      |
|  Menu navigasi            |  +----------------------------+
|                           |  |                            |
|  [icon] Dashboard         |  |  Konten halaman            |
|  [icon] Pesanan Penjualan |  |  (padding 24px)            |
|  [icon] Pembayaran        |  |                            |
|  [icon] Piutang           |  |                            |
|  [icon] Pembelian         |  |                            |
|  [icon] Absensi           |  |                            |
|  [icon] Lembur            |  |                            |
|  [icon] Gaji Mingguan     |  |                            |
|  [icon] Laporan           |  |                            |
|  ----------------------   |  |                            |
|  [icon] Master Data       |  |                            |
|  [icon] Pengaturan        |  |                            |
+---------------------------+  +----------------------------+
```

### 2.2 Aturan Sidebar

```tsx
// Sidebar: lebar 240px, background primary, teks putih
// Item aktif: background rgba(255,255,255,0.15), rounded-lg
// Item hover: background rgba(255,255,255,0.08)
// Icon: lucide-react ukuran 18px, selalu ada di kiri label
// Padding item: py-2.5 px-3
// Gap antar item: gap-1
// Pemisah grup: border-t border-white/10 my-2
```

### 2.3 Header Bar

```tsx
// Tinggi: 64px, background surface, border-b border
// Kiri: judul halaman (text-xl font-bold)
// Kanan: tombol aksi utama halaman (misal: Tambah Pesanan)
// Padding horizontal: px-6
```

---

## 3. Komponen Dasar

### 3.1 Tombol

Ukuran tombol tidak boleh terlalu kecil. Gunakan ukuran minimal berikut:

```tsx
// Tombol Utama (Primary)
// bg: primary, text: white, hover: primary-hover
// height: 40px minimal, padding: px-4 py-2.5
// font: text-sm font-semibold
// radius: rounded-lg
// icon kiri opsional: size 16px, mr-2

// Tombol Sekunder (Outline)
// border: 1.5px border-border-strong
// bg: transparent, hover: surface-muted
// height: 40px minimal, padding: px-4 py-2.5

// Tombol Aksen (Accent)
// bg: accent, text: white
// Digunakan untuk aksi sekunder penting seperti Export Excel

// Tombol Danger
// bg: danger, text: white
// Hanya untuk aksi hapus yang sudah dikonfirmasi

// Tombol Icon Only
// Ukuran minimal: 36px x 36px
// rounded-lg, border, bg surface, hover: surface-muted
```

Contoh class Tailwind untuk tombol utama:

```tsx
<button className="inline-flex items-center gap-2 px-4 py-2.5 bg-[--primary] text-white text-sm font-semibold rounded-lg hover:bg-[--primary-hover] transition-colors min-h-[40px]">
  <PlusIcon size={16} />
  Tambah Pesanan
</button>
```

### 3.2 Input dan Form

```tsx
// Input text, select, textarea
// height: 40px (textarea dikecualikan)
// padding: px-3 py-2
// border: 1.5px border-border, focus: border-primary
// radius: rounded-lg
// font: text-sm
// background: white
// placeholder: text-muted

// Label
// text-sm font-medium text-text-primary
// margin-bottom: mb-1.5

// Error message
// text-xs text-danger, mt-1
// Tampilkan ikon AlertCircle size 12 di kiri pesan error

// Required indicator
// Tambah tanda * berwarna danger setelah label
```

### 3.3 Card

```tsx
// background: surface (white)
// border: 1px border-border
// radius: rounded-xl
// shadow: shadow-sm
// padding: p-5

// Card Metrik Dashboard
// Lebih besar: p-6
// Label metrik: text-xs font-semibold uppercase tracking-wider text-text-secondary
// Nilai metrik: text-2xl font-bold font-mono text-text-primary
// Sub-keterangan: text-xs text-text-muted, mt-1
// Icon dekoratif: pojok kanan atas, size 20px, color muted
```

### 3.4 Tabel

```tsx
// Container: rounded-xl border border-border overflow-hidden shadow-sm
// Header row: bg-surface-muted, text-xs font-semibold uppercase tracking-wider text-text-secondary
// Header cell: px-4 py-3
// Body row: bg-white, border-t border-border
// Body row hover: bg-surface-muted/50 transition-colors
// Body cell: px-4 py-3.5 text-sm text-text-primary
// Cell angka uang: font-mono text-right
// Cell status: tampilkan Badge

// Baris kosong (empty state):
// Tampilkan di tengah, ikon PackageOpen size 40 warna muted
// Teks: "Belum ada data", text-sm text-text-muted
// Sub-teks opsional: petunjuk untuk tambah data pertama

// Pagination:
// Minimal: tombol Sebelumnya dan Berikutnya + keterangan "1-10 dari 50 data"
// Gunakan tinggi tombol minimal 36px
```

### 3.5 Badge Status

Gunakan badge dengan background warna sesuai status. Jangan gunakan hanya warna teks tanpa background.

```tsx
// Ukuran badge: px-2.5 py-0.5 text-xs font-semibold rounded-full

// Status Pesanan
Diproses    : bg-info-bg     text-info
Selesai     : bg-success-bg  text-success
Diambil/Dikirim: bg-surface-muted text-text-secondary
Batal       : bg-danger-bg   text-danger

// Status Pembayaran
Belum Bayar : bg-danger-bg   text-danger
DP          : bg-warning-bg  text-warning
Cicilan     : bg-info-bg     text-info
Lunas       : bg-success-bg  text-success
Lebih Bayar : bg-accent/15   text-accent

// Status Gaji
Draft       : bg-surface-muted text-text-secondary
Dibayar     : bg-success-bg  text-success
Batal       : bg-danger-bg   text-danger

// Status Absensi
Hadir       : bg-success-bg  text-success
Izin        : bg-warning-bg  text-warning
Tidak Hadir : bg-danger-bg   text-danger
```

### 3.6 Dialog dan Modal

```tsx
// Overlay: bg-black/40 backdrop-blur-sm
// Dialog container: bg-surface rounded-2xl shadow-lg
// Lebar: max-w-md untuk konfirmasi, max-w-2xl untuk form, max-w-4xl untuk form besar
// Padding: p-6
// Header dialog: text-lg font-bold + tombol tutup (X) di pojok kanan
// Footer dialog: flex justify-end gap-2, tombol Cancel + tombol Aksi

// Dialog Konfirmasi Hapus
// Tampilkan ikon Trash2 berwarna danger, size 40 di atas judul
// Teks peringatan jelas, bukan hanya "Yakin hapus?"
// Tombol hapus: bg-danger
```

### 3.7 Breadcrumb dan Page Header

```tsx
// Breadcrumb: text-xs text-text-muted, separator chevron-right size 12
// Page header: flex justify-between items-center, mb-6
// Kiri: judul + breadcrumb di atasnya
// Kanan: tombol aksi utama halaman
```

---

## 4. Halaman Dashboard

### 4.1 Layout Dashboard

```
+----------------------------------------------------------+
|  Selamat datang, [Nama]          Senin, 26 Mei 2026      |
+----------------------------------------------------------+
|  LABA PESANAN (Bulan Ini)                                |
|  +------------+ +------------+ +------------+ +--------+ |
|  | Total      | | Total      | | Laba       | | Margin | |
|  | Penjualan  | | Biaya      | | Bersih     | | Laba   | |
|  +------------+ +------------+ +------------+ +--------+ |
|  +--------------------+ +-----------------------------+  |
|  | Jumlah Pesanan     | | Total Piutang Pelanggan     |  |
|  +--------------------+ +-----------------------------+  |
+----------------------------------------------------------+
|  ARUS KAS (Bulan Ini)                                    |
|  +------------+ +------------+ +------------+           |
|  | Kas Masuk  | | Kas Keluar | | Selisih    |           |
|  +------------+ +------------+ +------------+           |
|  +--------------------+ +-----------------------------+  |
|  | Pembelian Bulan Ini| | Gaji Minggu Ini             |  |
|  +--------------------+ +-----------------------------+  |
+----------------------------------------------------------+
|  Pesanan Terbaru              Piutang Menunggu           |
|  (Tabel 5 baris)              (Tabel 5 baris)            |
+----------------------------------------------------------+
```

### 4.2 Card Metrik

Setiap card metrik memiliki:

- Label seksi kecil di atas (uppercase, muted)
- Nilai besar di tengah (font-mono, bold)
- Perubahan atau sub-info kecil di bawah
- Ikon dekoratif di pojok kanan atas

Warna border kiri card untuk membedakan kategori:

```tsx
// Laba pesanan: border-l-4 border-l-[--primary]
// Arus kas masuk: border-l-4 border-l-[--success]
// Arus kas keluar: border-l-4 border-l-[--danger]
// Piutang: border-l-4 border-l-[--accent]
```

---

## 5. Halaman List Data

### 5.1 Struktur Halaman List

```
+----------------------------------------------------------+
|  Page Header: Judul + Tombol Tambah                      |
+----------------------------------------------------------+
|  Filter bar: Search input + filter dropdown + tombol     |
|  Export Excel (jika ada)                                 |
+----------------------------------------------------------+
|  Tabel data dengan pagination                            |
+----------------------------------------------------------+
```

### 5.2 Filter Bar

```tsx
// Container: flex flex-wrap gap-3 items-center mb-4
// Search input: min-w-[240px], ada ikon Search di kiri
// Filter select: min-w-[160px]
// Tombol Export: di kanan, gunakan variant accent
// Semua elemen tinggi 40px agar sejajar
```

---

## 6. Halaman Form

### 6.1 Form Tambah/Edit

```tsx
// Layout: max-w-3xl untuk form sederhana, max-w-5xl untuk form dengan tabel item
// Card utama: rounded-xl border shadow-sm p-6
// Seksi form dipisah dengan label seksi + garis pemisah
// Grid: grid grid-cols-1 md:grid-cols-2 gap-4 untuk field berpasangan
// Field full width: col-span-2

// Footer form
// Sticky di bawah atau di akhir form
// Tombol Batal (outline) + Tombol Simpan (primary)
// Tombol Simpan menampilkan spinner saat loading
// Lebar tombol minimal: min-w-[120px]
```

### 6.2 Tabel Item dalam Form (Penjualan, Pembelian)

```tsx
// Tabel inline di dalam form card
// Kolom aksi: tombol hapus baris (ikon Trash2, size 36px)
// Tombol Tambah Baris: di bawah tabel, full width, variant dashed outline
// Baris otomatis menghitung total saat qty atau harga berubah
// Baris terakhir: row total dengan background surface-muted, font bold
```

---

## 7. Halaman Detail Transaksi

### 7.1 Layout Detail

```
+----------------------------------------------------------+
|  Header: Nomor transaksi + Badge status + Tombol aksi    |
+----------------------------------------------------------+
|  Info Utama (Card)        |  Ringkasan Keuangan (Card)   |
|  Pelanggan, tanggal, dll  |  Total jual, biaya, laba     |
+---------------------------+------------------------------+
|  Tabel Detail Item (Card)                                |
+----------------------------------------------------------+
|  Riwayat Pembayaran (Card)     |  Foto Nota (Card)       |
+--------------------------------+--------------------------|
```

### 7.2 Tombol Aksi di Halaman Detail

```tsx
// Kelompokkan tombol di header kanan
// Urutan: Edit, Tambah Pembayaran, Export PDF (jika ada), Hapus
// Tombol Hapus: variant outline dengan text dan icon berwarna danger
// Gunakan dropdown (DropdownMenu shadcn) jika tombol lebih dari 3
```

---

## 8. Komponen Upload Foto

```tsx
// Area upload: border-2 border-dashed border-border, rounded-xl
// Padding: p-6, text-center
// Icon: UploadCloud size 32, warna muted
// Teks: "Klik atau seret foto ke sini"
// Sub-teks: "JPG, JPEG, PNG atau PDF. Maks 5 MB"
// Setelah upload: tampilkan preview thumbnail + tombol hapus (X)
// Preview: rounded-lg, max-h-48, object-contain
// Ukuran area minimal: min-h-[120px]
```

---

## 9. Responsif dan Ukuran Minimum

### 9.1 Breakpoint

```tsx
// Mobile  : >= 375px  (1 kolom, sidebar jadi drawer)
// Tablet  : >= 768px  (sidebar mini atau drawer)
// Desktop : >= 1280px (sidebar penuh 240px)
```

### 9.2 Aturan Ukuran Minimum

Jangan pernah membuat elemen interaktif lebih kecil dari ukuran berikut:

| Elemen | Ukuran Minimum |
|---|---|
| Tombol teks | 40px tinggi, 80px lebar |
| Tombol icon only | 36px x 36px |
| Input, select | 40px tinggi |
| Checkbox, radio | 18px x 18px |
| Baris tabel | 48px tinggi |
| Item dropdown | 36px tinggi |
| Badge | 20px tinggi |

### 9.3 Sidebar Mobile

```tsx
// Gunakan Sheet dari shadcn/ui sebagai drawer di mobile
// Tombol hamburger: fixed bottom-right atau di header bar
// Overlay gelap saat drawer terbuka
```

---

## 10. State UI

### 10.1 Loading State

```tsx
// Tabel loading: tampilkan Skeleton rows (5 baris) dengan animasi pulse
// Card metrik loading: Skeleton dengan lebar acak dan tinggi sesuai konten
// Tombol loading: tampilkan Loader2 spin di kiri teks, disable tombol
// Halaman pertama kali load: Skeleton layout penuh, bukan spinner putaran
```

### 10.2 Empty State

```tsx
// Tabel kosong: ikon besar di tengah + teks + sub-teks + tombol aksi
// Ikon yang disarankan per halaman:
//   Pesanan    : ShoppingBag
//   Pembelian  : Package
//   Piutang    : CreditCard
//   Absensi    : CalendarCheck
//   Gaji       : Banknote
//   Laporan    : FileText
//   Master data: Database
// Teks: "Belum ada [nama data]"
// Sub-teks: "Mulai dengan menambahkan [nama data] pertama."
// Tombol: "Tambah [nama data]" jika user punya akses
```

### 10.3 Error State

```tsx
// Error query: Card dengan ikon AlertCircle berwarna danger
// Teks: pesan error yang mudah dipahami + tombol "Coba Lagi"
// Jangan tampilkan stack trace atau error teknis ke user
// Form error: tampilkan di bawah field terkait, bukan hanya toast
// Toast: gunakan untuk notifikasi sukses dan error aksi (simpan, hapus)
```

---

## 11. Template Excel

### 11.1 Panduan Umum Template Excel

Semua file Excel yang diekspor harus mengikuti aturan berikut:

1. Gunakan library `xlsx` (SheetJS) dengan mode penuh untuk styling.
2. Setiap laporan memiliki satu sheet utama dan satu sheet info (metadata laporan).
3. Jangan ekspor data mentah tanpa header dan format.
4. Semua angka uang diformat sebagai angka dengan format currency IDR, bukan teks.
5. Semua tanggal diformat sebagai `DD/MM/YYYY`.
6. Gunakan frozen row untuk baris header agar tetap terlihat saat scroll.

### 11.2 Struktur Sheet Utama

Setiap sheet laporan memiliki struktur berikut dari atas ke bawah:

```
Baris 1   : Judul laporan (bold, large, merged cells, warna primary)
Baris 2   : Sub-judul: periode laporan dan tanggal cetak
Baris 3   : Kosong (spacer)
Baris 4   : Header kolom (bold, background primary, teks putih)
Baris 5+  : Data baris
Baris N   : Baris total/ringkasan (bold, background surface-muted)
```

### 11.3 Warna Excel

```ts
// Gunakan konstanta warna ini secara konsisten di semua sheet
const EXCEL_COLORS = {
  headerBg:      '1A3C2E',  // primary hijau tua
  headerText:    'FFFFFF',  // putih
  totalBg:       'F1EFE9',  // surface-muted krem
  totalText:     '1C1917',  // text-primary
  accentBg:      'C8873A',  // accent cokelat emas
  rowAlt:        'FAFAF8',  // baris selang-seling
  rowNormal:     'FFFFFF',  // baris normal
  borderColor:   'E2DDD6',  // border
  titleText:     '1A3C2E',  // judul
  subtitleText:  '6B6560',  // sub-judul
  positiveText:  '2D6A4F',  // angka positif/laba
  negativeText:  '991B1B',  // angka negatif/rugi
}
```

### 11.4 Style Header Kolom Excel

```ts
const headerCellStyle = {
  font: { bold: true, color: { rgb: 'FFFFFF' }, size: 10, name: 'Calibri' },
  fill: { fgColor: { rgb: '1A3C2E' }, patternType: 'solid' },
  alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
  border: {
    top:    { style: 'thin', color: { rgb: 'FFFFFF' } },
    bottom: { style: 'thin', color: { rgb: 'FFFFFF' } },
    left:   { style: 'thin', color: { rgb: 'FFFFFF' } },
    right:  { style: 'thin', color: { rgb: 'FFFFFF' } },
  },
}
```

### 11.5 Style Baris Data Excel

```ts
// Baris normal
const dataCellStyle = {
  font: { size: 10, name: 'Calibri' },
  fill: { fgColor: { rgb: 'FFFFFF' }, patternType: 'solid' },
  border: {
    bottom: { style: 'hair', color: { rgb: 'E2DDD6' } },
    right:  { style: 'hair', color: { rgb: 'E2DDD6' } },
  },
  alignment: { vertical: 'center' },
}

// Baris selang-seling (zebra striping)
const dataAltCellStyle = {
  ...dataCellStyle,
  fill: { fgColor: { rgb: 'FAFAF8' }, patternType: 'solid' },
}

// Cell angka uang
const currencyCellStyle = {
  ...dataCellStyle,
  numFmt: '#,##0',
  alignment: { horizontal: 'right', vertical: 'center' },
}

// Baris total
const totalCellStyle = {
  font: { bold: true, size: 10, name: 'Calibri' },
  fill: { fgColor: { rgb: 'F1EFE9' }, patternType: 'solid' },
  border: {
    top:    { style: 'medium', color: { rgb: 'C8C0B4' } },
    bottom: { style: 'medium', color: { rgb: 'C8C0B4' } },
  },
  numFmt: '#,##0',
  alignment: { horizontal: 'right', vertical: 'center' },
}
```

### 11.6 Style Judul Laporan Excel

```ts
// Baris 1: Judul utama
const titleStyle = {
  font: { bold: true, size: 14, name: 'Calibri', color: { rgb: '1A3C2E' } },
  alignment: { horizontal: 'left', vertical: 'center' },
}

// Baris 2: Sub-judul periode
const subtitleStyle = {
  font: { size: 10, name: 'Calibri', color: { rgb: '6B6560' } },
  alignment: { horizontal: 'left', vertical: 'center' },
}
```

### 11.7 Lebar Kolom Default

```ts
// Atur lebar kolom secara eksplisit agar tidak terpotong
// Satuan: karakter
const COLUMN_WIDTHS = {
  nomor:          6,
  tanggal:        14,
  kode:           16,
  nama_pendek:    20,
  nama_panjang:   30,
  deskripsi:      36,
  qty:            8,
  harga:          16,
  total:          18,
  status:         14,
  catatan:        30,
}
```

### 11.8 Sheet Info (Metadata)

Setiap file Excel memiliki sheet kedua bernama "Info" berisi:

| Baris | Isi |
|---|---|
| 1 | Nama laporan |
| 2 | Periode laporan |
| 3 | Tanggal dan jam dicetak |
| 4 | Nama user yang mencetak |
| 5 | Nama usaha: Usaha Mebel |

### 11.9 Spesifikasi Per Laporan Excel

#### Laporan Penjualan

Nama file: `Laporan_Penjualan_[BulanTahun].xlsx`

Kolom dan lebar:

| Kolom | Lebar |
|---|---|
| No | 6 |
| Tanggal | 14 |
| No Pesanan | 18 |
| Pelanggan | 24 |
| Produk | 28 |
| Qty | 8 |
| Harga Jual/Unit | 18 |
| Total Jual | 18 |
| Total Biaya Pesanan | 20 |
| Laba Bersih | 18 |
| Total Dibayar | 18 |
| Sisa Piutang | 16 |
| Status Pesanan | 16 |
| Status Pembayaran | 18 |

Baris total: SUM untuk kolom Total Jual, Total Biaya Pesanan, Laba Bersih, Total Dibayar, Sisa Piutang.

Warnai cell Laba Bersih: hijau jika positif, merah jika negatif.

#### Laporan Pembelian

Nama file: `Laporan_Pembelian_[BulanTahun].xlsx`

Kolom dan lebar:

| Kolom | Lebar |
|---|---|
| No | 6 |
| Tanggal | 14 |
| No Pembelian | 18 |
| Supplier | 24 |
| Item | 28 |
| Kategori | 20 |
| Qty | 8 |
| Harga Satuan | 18 |
| Total | 18 |
| Metode Bayar | 16 |
| Catatan | 30 |

Baris total: SUM untuk kolom Total.

#### Laporan Gaji Mingguan

Nama file: `Laporan_Gaji_[Periode].xlsx`

Kolom dan lebar:

| Kolom | Lebar |
|---|---|
| No | 6 |
| Karyawan | 24 |
| Periode Mulai | 16 |
| Periode Selesai | 16 |
| Total Hadir | 12 |
| Total Lembur (Hari) | 18 |
| Gaji Manual | 18 |
| Uang Lembur | 18 |
| Bonus | 16 |
| Potongan | 16 |
| Total Gaji | 18 |
| Status | 12 |

Baris total: SUM untuk Gaji Manual, Uang Lembur, Bonus, Potongan, Total Gaji.

#### Laporan Piutang

Nama file: `Laporan_Piutang_[BulanTahun].xlsx`

Kolom dan lebar:

| Kolom | Lebar |
|---|---|
| No | 6 |
| No Pesanan | 18 |
| Tanggal Pesanan | 16 |
| Pelanggan | 24 |
| Total Penjualan | 18 |
| Total Dibayar | 18 |
| Sisa Piutang | 18 |
| Status Pembayaran | 18 |
| Tgl Bayar Terakhir | 18 |

Urutkan dari sisa piutang terbesar ke terkecil.

Baris total: SUM untuk Total Penjualan, Total Dibayar, Sisa Piutang.

Warnai cell Sisa Piutang merah jika lebih dari 0.

---

## 12. Notifikasi dan Toast

```tsx
// Gunakan komponen Toaster dari shadcn/ui
// Posisi: top-right
// Durasi: 4000ms untuk sukses, 6000ms untuk error

// Sukses: ikon CheckCircle2 warna success, border-l-4 border-success
// Error: ikon XCircle warna danger, border-l-4 border-danger
// Info: ikon Info warna info, border-l-4 border-info

// Pesan toast:
// Simpan berhasil    : "[Nama data] berhasil disimpan."
// Hapus berhasil     : "[Nama data] berhasil dihapus."
// Export berhasil    : "File Excel berhasil diunduh."
// Error simpan       : "Gagal menyimpan data. Coba lagi."
// Error umum         : "Terjadi kesalahan. Hubungi admin."
```

---

## 13. Larangan Desain

Agent tidak boleh:

1. Membuat tombol dengan tinggi kurang dari 36px.
2. Menggunakan warna teks abu-abu muda pada latar putih (kontras rendah).
3. Menampilkan angka uang tanpa format Rupiah.
4. Menggunakan emoji sebagai pengganti ikon. Gunakan lucide-react.
5. Membuat tabel tanpa empty state dan loading state.
6. Menggunakan warna acak yang tidak ada di palet CSS variables.
7. Membuat form tanpa pesan error inline di bawah field.
8. Mengekspor Excel tanpa header, judul laporan, dan baris total.
9. Menggunakan font system default (Arial, sans-serif) tanpa mengimpor Plus Jakarta Sans.
10. Membuat layout yang pecah di lebar layar 375px ke atas.
