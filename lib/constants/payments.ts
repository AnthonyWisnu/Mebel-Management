import type { PaymentMethod } from "@/types/status";

export const PAYMENT_METHODS = [
  "Tunai",
  "Transfer",
  "QRIS",
  "Lainnya",
] as const satisfies readonly PaymentMethod[];
