import type { PurchaseCategory } from "@/types/status";

export const PURCHASE_CATEGORIES = [
  "Bahan Baku",
  "Bahan Finishing",
  "Bahan Penunjang",
  "Alat Kerja",
  "Perlengkapan Kerja",
  "Operasional",
  "Servis/Perbaikan",
  "Lain-lain",
] as const satisfies readonly PurchaseCategory[];
