export type OrderStatus = "Diproses" | "Diambil/Dikirim" | "Selesai";

export type PaymentStatus =
  | "Belum Bayar"
  | "DP"
  | "Cicilan"
  | "Lunas"
  | "Lebih Bayar";

export type AttendanceStatus = "Hadir" | "Izin" | "Tidak Hadir";

export type PayrollStatus = "Draft" | "Dibayar" | "Batal";

export type PurchaseCategory =
  | "Bahan Baku"
  | "Bahan Finishing"
  | "Bahan Penunjang"
  | "Alat Kerja"
  | "Perlengkapan Kerja"
  | "Operasional"
  | "Servis/Perbaikan"
  | "Lain-lain";

export type PaymentMethod = "Tunai" | "Transfer" | "QRIS" | "Lainnya";
