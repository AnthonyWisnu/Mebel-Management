import type {
  AttendanceStatus,
  OrderStatus,
  PaymentStatus,
  PayrollStatus,
} from "@/types/status";

export const ORDER_STATUSES = [
  "Diproses",
  "Diambil/Dikirim",
  "Selesai",
] as const satisfies readonly OrderStatus[];

export const PAYMENT_STATUSES = [
  "Belum Bayar",
  "DP",
  "Cicilan",
  "Lunas",
  "Lebih Bayar",
] as const satisfies readonly PaymentStatus[];

export const ATTENDANCE_STATUSES = [
  "Hadir",
  "Izin",
  "Tidak Hadir",
] as const satisfies readonly AttendanceStatus[];

export const PAYROLL_STATUSES = [
  "Draft",
  "Dibayar",
  "Batal",
] as const satisfies readonly PayrollStatus[];
