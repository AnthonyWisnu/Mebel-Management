import type { SeedClient } from "./client";
import { dateDaysAgo } from "./dates";
import { supplierIds } from "./master";

const purchaseIds = [
  "88888888-8888-4888-8888-888888888801",
  "88888888-8888-4888-8888-888888888802",
  "88888888-8888-4888-8888-888888888803",
  "88888888-8888-4888-8888-888888888804",
  "88888888-8888-4888-8888-888888888805",
  "88888888-8888-4888-8888-888888888806",
  "88888888-8888-4888-8888-888888888807",
];

type CategoryMap = Map<string, string>;

export async function seedPurchases(supabase: SeedClient, categories: CategoryMap) {
  console.log("Seeding purchases");
  await must(supabase.from("purchases").upsert(purchases(), { onConflict: "id" }));
  console.log("Seeding purchase_items");
  await must(supabase.from("purchase_items").upsert(purchaseItems(categories), { onConflict: "id" }));
}

function purchases() {
  const methods = ["Tunai", "Transfer", "QRIS", "Transfer", "Tunai", "Lainnya", "Transfer"] as const;
  return purchaseIds.map((id, index) => ({
    id,
    purchase_number: `PBL-SEED-${String(index + 1).padStart(4, "0")}`,
    supplier_id: supplierIds[index],
    purchase_date: dateDaysAgo([2, 7, 13, 21, 29, 39, 48][index]),
    payment_method: methods[index],
    notes: "Pembelian dummy development",
    receipt_path: null,
  }));
}

function purchaseItems(categories: CategoryMap) {
  const rows = [
    row(0, 0, "Bahan Baku", "Papan multipleks 18mm", 8, 245000),
    row(1, 0, "Bahan Finishing", "Cat melamine clear", 4, 185000),
    row(2, 1, "Bahan Baku", "Kayu jati oven", 12, 320000),
    row(3, 1, "Alat Kerja", "Mata bor kayu set", 2, 95000),
    row(4, 2, "Bahan Penunjang", "Engsel sendok slow motion", 24, 18000),
    row(5, 2, "Perlengkapan Kerja", "Amplas grit campur", 30, 4500),
    row(6, 3, "Bahan Baku", "HPL motif kayu", 10, 165000),
    row(7, 3, "Operasional", "Ongkos angkut bahan", 1, 250000),
    row(8, 4, "Bahan Finishing", "Thinner dan hardener", 6, 75000),
    row(9, 4, "Servis/Perbaikan", "Servis mesin serut", 1, 450000),
    row(10, 5, "Alat Kerja", "Clamp F 12 inch", 6, 85000),
    row(11, 5, "Lain-lain", "Konsumsi tim produksi", 1, 180000),
    row(12, 6, "Bahan Penunjang", "Rel laci heavy duty", 8, 95000),
    row(13, 6, "Bahan Baku", "Papan MDF 15mm", 10, 175000),
  ];
  return rows.map((item) => ({ ...item, category_id: requireCategory(categories, item.category_id) }));
}

function row(index: number, purchaseIndex: number, category_id: string, item_name: string, qty: number, unit_price: number) {
  return {
    id: `99999999-9999-4999-8999-9999999999${String(index + 1).padStart(2, "0")}`,
    purchase_id: purchaseIds[purchaseIndex],
    category_id,
    item_name,
    qty,
    unit_price,
    notes: "Item pembelian dummy",
  };
}

function requireCategory(categories: CategoryMap, name: string) {
  const id = categories.get(name);
  if (!id) throw new Error(`Kategori tidak ditemukan: ${name}`);
  return id;
}

async function must<T>(promise: PromiseLike<{ error: T | null }>) {
  const { error } = await promise;
  if (error) throw error;
}
