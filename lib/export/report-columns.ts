import type { ExcelColumn } from "./excel";

export const salesReportColumns: ExcelColumn[] = [
  { header: "Tanggal", key: "tanggal", width: 14 },
  { header: "No Pesanan", key: "no_pesanan", width: 18 },
  { header: "Pelanggan", key: "customer", width: 24 },
  { header: "Produk", key: "produk", width: 24 },
  { header: "Deskripsi Custom", key: "deskripsi", width: 28 },
  { header: "Qty", key: "qty", width: 10 },
  { header: "Harga Jual per Unit", key: "harga_satuan", width: 18 },
  { header: "Total Jual", key: "total_jual", width: 18 },
  { header: "Total Biaya Pesanan", key: "biaya_pesanan", width: 20 },
  { header: "Laba Bersih Pesanan", key: "laba_bersih", width: 20 },
  { header: "Total Dibayar", key: "total_dibayar", width: 18 },
  { header: "Sisa Piutang", key: "sisa_piutang", width: 18 },
  { header: "Status Pesanan", key: "status_pesanan", width: 18 },
  { header: "Status Pembayaran", key: "status_pembayaran", width: 18 },
];

export const purchaseReportColumns: ExcelColumn[] = [
  { header: "Tanggal", key: "tanggal", width: 14 },
  { header: "No Pembelian", key: "no_pembelian", width: 18 },
  { header: "Supplier", key: "supplier", width: 24 },
  { header: "Item", key: "item", width: 24 },
  { header: "Kategori", key: "kategori", width: 22 },
  { header: "Qty", key: "qty", width: 10 },
  { header: "Harga Satuan", key: "harga_satuan", width: 18 },
  { header: "Total", key: "total", width: 18 },
  { header: "Metode Bayar", key: "metode_bayar", width: 16 },
  { header: "Catatan", key: "catatan", width: 28 },
];

export const payrollReportColumns: ExcelColumn[] = [
  { header: "Periode", key: "periode", width: 24 },
  { header: "Karyawan", key: "karyawan", width: 24 },
  { header: "Hadir", key: "hadir", width: 10 },
  { header: "Lembur", key: "lembur", width: 10 },
  { header: "Gaji Pokok", key: "gaji_pokok", width: 18 },
  { header: "Uang Lembur", key: "uang_lembur", width: 18 },
  { header: "Bonus", key: "bonus", width: 16 },
  { header: "Potongan", key: "potongan", width: 16 },
  { header: "Total Gaji", key: "total_gaji", width: 18 },
  { header: "Status", key: "status", width: 14 },
];

export const receivableReportColumns: ExcelColumn[] = [
  { header: "Tanggal", key: "tanggal", width: 14 },
  { header: "No Pesanan", key: "no_pesanan", width: 18 },
  { header: "Pelanggan", key: "customer", width: 24 },
  { header: "Total Pesanan", key: "total_pesanan", width: 18 },
  { header: "Total Dibayar", key: "total_dibayar", width: 18 },
  { header: "Sisa Piutang", key: "sisa_piutang", width: 18 },
  { header: "Status Pembayaran", key: "status_pembayaran", width: 18 },
];

export const cashFlowReportColumns: ExcelColumn[] = [
  { header: "Tanggal", key: "tanggal", width: 14 },
  { header: "Jenis", key: "jenis", width: 16 },
  { header: "Kategori", key: "kategori", width: 24 },
  { header: "Keterangan", key: "keterangan", width: 32 },
  { header: "Nominal", key: "nominal", width: 18 },
];
