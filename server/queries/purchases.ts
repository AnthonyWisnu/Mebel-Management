import { calculatePurchaseTotal } from "@/lib/calculations/purchases";
import { createClient } from "@/lib/supabase/server";
import { createTransactionFileUrl } from "@/server/storage/transaction-files";

export async function getPurchasesList() {
  const supabase = await createClient();
  const [{ data: purchases, error }, { data: suppliers }, { data: items }] =
    await Promise.all([
      supabase.from("purchases").select("*").order("purchase_date", { ascending: false }),
      supabase.from("suppliers").select("id, name"),
      supabase.from("purchase_items").select("purchase_id, qty, unit_price"),
    ]);

  if (error) throw error;
  const supplierMap = new Map((suppliers ?? []).map((row) => [row.id, row.name]));

  return (purchases ?? []).map((purchase) => {
    const purchaseItems = (items ?? []).filter((item) => item.purchase_id === purchase.id);

    return {
      ...purchase,
      supplier_name: purchase.supplier_id ? supplierMap.get(purchase.supplier_id) ?? "-" : "-",
      total: calculatePurchaseTotal(purchaseItems),
    };
  });
}

export async function getPurchaseFormOptions() {
  const supabase = await createClient();
  const [{ data: suppliers }, { data: categories }] = await Promise.all([
    supabase.from("suppliers").select("id, name").eq("is_active", true).order("name"),
    supabase.from("purchase_categories").select("id, name").eq("is_active", true).order("name"),
  ]);

  return { categories: categories ?? [], suppliers: suppliers ?? [] };
}

export async function getPurchaseDetail(id: string) {
  const supabase = await createClient();
  const [{ data: purchase }, { data: items }, { data: categories }] = await Promise.all([
    supabase.from("purchases").select("*").eq("id", id).single(),
    supabase.from("purchase_items").select("*").eq("purchase_id", id).order("created_at"),
    supabase.from("purchase_categories").select("id, name"),
  ]);

  if (!purchase) return null;

  const categoryMap = new Map((categories ?? []).map((row) => [row.id, row.name]));

  return {
    items: (items ?? []).map((item) => ({
      ...item,
      category_name: categoryMap.get(item.category_id) ?? "-",
    })),
    purchase,
    receiptUrl: await createTransactionFileUrl(purchase.receipt_path),
    total: calculatePurchaseTotal(items ?? []),
  };
}
