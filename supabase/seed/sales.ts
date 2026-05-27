import type { SeedClient } from "./client";
import { customerIds, productIds } from "./master";
import { dateDaysAgo } from "./dates";

const saleIds = [
  "55555555-5555-4555-8555-555555555501",
  "55555555-5555-4555-8555-555555555502",
  "55555555-5555-4555-8555-555555555503",
  "55555555-5555-4555-8555-555555555504",
  "55555555-5555-4555-8555-555555555505",
  "55555555-5555-4555-8555-555555555506",
  "55555555-5555-4555-8555-555555555507",
];

export async function seedSales(supabase: SeedClient) {
  console.log("Seeding sales");
  await must(supabase.from("sales").upsert(sales(), { onConflict: "id" }));
  console.log("Seeding sales_items");
  await must(supabase.from("sales_items").upsert(salesItems(), { onConflict: "id" }));
  console.log("Seeding sales_payments");
  await must(supabase.from("sales_payments").upsert(salesPayments(), { onConflict: "id" }));
}

function sales() {
  const statuses = ["Diproses", "Selesai", "Diambil/Dikirim", "Diproses", "Selesai", "Diproses", "Diambil/Dikirim"] as const;
  return saleIds.map((id, index) => ({
    id,
    order_number: `PSN-SEED-${String(index + 1).padStart(4, "0")}`,
    customer_id: customerIds[index],
    sale_date: dateDaysAgo([4, 9, 16, 24, 35, 43, 52][index]),
    order_status: statuses[index],
    notes: "Data dummy development",
    receipt_path: null,
  }));
}

function salesItems() {
  return [
    item(0, 0, 0, 1, 3500000, 2200000), item(1, 1, 1, 1, 7200000, 5100000),
    item(2, 2, 2, 1, 12500000, 8500000), item(3, 3, 3, 2, 1800000, 2400000),
    item(4, 4, 4, 1, 2500000, 1600000), item(5, 5, 5, 1, 5800000, 3900000),
    item(6, 6, 6, 1, 2200000, 1400000), item(7, 1, 0, 1, 3500000, 2100000),
    item(8, 2, 4, 1, 2500000, 1700000), item(9, 4, 6, 2, 2200000, 2700000),
    item(10, 6, 2, 1, 12500000, 8300000),
  ];
}

function salesPayments() {
  return [
    pay(0, 0, 3500000, "Tunai"), pay(1, 1, 2500000, "Transfer"),
    pay(2, 2, 5000000, "Transfer"), pay(3, 2, 4000000, "QRIS"),
    pay(4, 3, 1000000, "Tunai"), pay(5, 4, 2500000, "Transfer"),
    pay(6, 4, 3500000, "Transfer"), pay(7, 5, 1500000, "Tunai"),
    pay(8, 6, 6600000, "QRIS"),
  ];
}

function item(index: number, saleIndex: number, productIndex: number, qty: number, unit_price: number, total_order_cost: number) {
  const names = ["Lemari 2 Pintu", "Meja Makan 6 Kursi", "Kitchen Set", "Meja Belajar Anak", "Rak TV Minimalis", "Tempat Tidur 160x200", "Meja Kerja"];
  return {
    id: `66666666-6666-4666-8666-6666666666${String(index + 1).padStart(2, "0")}`,
    sale_id: saleIds[saleIndex],
    product_id: productIds[productIndex],
    product_name: names[productIndex],
    custom_description: "Ukuran dan finishing menyesuaikan permintaan pelanggan.",
    qty,
    unit_price,
    total_order_cost,
    cost_notes: "Biaya bahan dan operasional pesanan.",
  };
}

function pay(index: number, saleIndex: number, amount: number, payment_method: "Tunai" | "Transfer" | "QRIS") {
  return {
    id: `77777777-7777-4777-8777-7777777777${String(index + 1).padStart(2, "0")}`,
    sale_id: saleIds[saleIndex],
    payment_date: dateDaysAgo([3, 8, 15, 10, 32, 30, 41, 42, 51][index]),
    amount,
    payment_method,
    proof_path: null,
    notes: "Pembayaran dummy development",
  };
}

async function must<T>(promise: PromiseLike<{ error: T | null }>) {
  const { error } = await promise;
  if (error) throw error;
}
