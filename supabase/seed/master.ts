import type { SeedClient } from "./client";

export const productIds = [
  "11111111-1111-4111-8111-111111111101",
  "11111111-1111-4111-8111-111111111102",
  "11111111-1111-4111-8111-111111111103",
  "11111111-1111-4111-8111-111111111104",
  "11111111-1111-4111-8111-111111111105",
  "11111111-1111-4111-8111-111111111106",
  "11111111-1111-4111-8111-111111111107",
];

export const customerIds = [
  "22222222-2222-4222-8222-222222222201",
  "22222222-2222-4222-8222-222222222202",
  "22222222-2222-4222-8222-222222222203",
  "22222222-2222-4222-8222-222222222204",
  "22222222-2222-4222-8222-222222222205",
  "22222222-2222-4222-8222-222222222206",
  "22222222-2222-4222-8222-222222222207",
];

export const supplierIds = [
  "33333333-3333-4333-8333-333333333301",
  "33333333-3333-4333-8333-333333333302",
  "33333333-3333-4333-8333-333333333303",
  "33333333-3333-4333-8333-333333333304",
  "33333333-3333-4333-8333-333333333305",
  "33333333-3333-4333-8333-333333333306",
  "33333333-3333-4333-8333-333333333307",
];

export const employeeIds = [
  "44444444-4444-4444-8444-444444444401",
  "44444444-4444-4444-8444-444444444402",
  "44444444-4444-4444-8444-444444444403",
  "44444444-4444-4444-8444-444444444404",
  "44444444-4444-4444-8444-444444444405",
  "44444444-4444-4444-8444-444444444406",
  "44444444-4444-4444-8444-444444444407",
];

const categoryNames = ["Bahan Baku", "Bahan Finishing", "Bahan Penunjang", "Alat Kerja", "Perlengkapan Kerja", "Operasional", "Servis/Perbaikan", "Lain-lain"];

export async function seedMasterData(supabase: SeedClient) {
  console.log("Seeding products");
  await must(supabase.from("products").upsert(products(), { onConflict: "id" }));
  console.log("Seeding customers");
  await must(supabase.from("customers").upsert(customers(), { onConflict: "id" }));
  console.log("Seeding suppliers");
  await must(supabase.from("suppliers").upsert(suppliers(), { onConflict: "id" }));
  console.log("Seeding employees");
  await must(supabase.from("employees").upsert(employees(), { onConflict: "id" }));
  console.log("Seeding purchase_categories");
  await must(supabase.from("purchase_categories").upsert(categories(), { onConflict: "name" }));
}

export async function getCategoryIds(supabase: SeedClient) {
  const { data, error } = await supabase.from("purchase_categories").select("id, name").in("name", categoryNames);
  if (error) throw error;
  return new Map((data ?? []).map((row) => [row.name, row.id]));
}

function products() {
  const names = ["Lemari 2 Pintu", "Meja Makan 6 Kursi", "Kitchen Set", "Meja Belajar Anak", "Rak TV Minimalis", "Tempat Tidur 160x200", "Meja Kerja"];
  return names.map((name, index) => ({
    id: productIds[index],
    name,
    default_unit_price: [3500000, 7200000, 12500000, 1800000, 2500000, 5800000, 2200000][index],
    description: `Produk custom ${name.toLowerCase()} untuk kebutuhan rumah.`,
    is_active: true,
  }));
}

function customers() {
  const names = ["Budi Santoso", "Siti Rahmawati", "Agus Prasetyo", "Dewi Lestari", "Rizky Hidayat", "Nur Aisyah", "Fajar Nugroho"];
  return names.map((name, index) => ({ id: customerIds[index], name, phone: `08${1287654300 + index}`, address: `Jl. Mebel Raya No. ${index + 11}`, notes: "Pelanggan dummy development", is_active: true }));
}

function suppliers() {
  const names = ["Toko Kayu Makmur", "UD Sumber Jati", "CV Bahan Bangunan Sentosa", "Toko Cat Warna Indah", "Mitra HPL Nusantara", "Toko Perkakas Jaya", "Depot Kayu Kalimantan"];
  return names.map((name, index) => ({ id: supplierIds[index], name, phone: `08${2234567800 + index}`, address: `Kawasan Material Blok ${index + 1}`, notes: "Supplier dummy development", is_active: true }));
}

function employees() {
  const rows = [["Joko Widodo", "Tukang Kayu"], ["Andi Saputra", "Finishing"], ["Hendra Gunawan", "Pengukir"], ["Wawan Setiawan", "Helper"], ["Teguh Prakoso", "Supervisor"], ["Dimas Arya", "Tukang Kayu"], ["Rudi Hartono", "Finishing"]];
  return rows.map(([full_name, position], index) => ({ id: employeeIds[index], full_name, phone: `08${3345678900 + index}`, address: `Gang Karyawan No. ${index + 1}`, notes: position, is_active: true }));
}

function categories() {
  return categoryNames.map((name) => ({ name, is_active: true }));
}

async function must<T>(promise: PromiseLike<{ error: T | null }>) {
  const { error } = await promise;
  if (error) throw error;
}
