"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { purchaseSchema } from "@/lib/validations/purchases";
import { createClient } from "@/lib/supabase/server";
import { getOptionalFile } from "@/lib/storage/files";
import { generateOrderNumber } from "@/lib/utils/generate-order-number";
import { uploadTransactionFile } from "@/server/storage/transaction-files";
import { requirePermission } from "./require-permission";

function parsePurchase(formData: FormData, purchaseNumber?: string) {
  return purchaseSchema.parse({
    items: JSON.parse(String(formData.get("items") ?? "[]")) as unknown,
    notes: formData.get("notes"),
    payment_method: formData.get("payment_method"),
    purchase_date: formData.get("purchase_date"),
    purchase_number: purchaseNumber ?? formData.get("purchase_number"),
    receipt_path: formData.get("receipt_path") ?? undefined,
    supplier_id: formData.get("supplier_id") || undefined,
  });
}

export async function createPurchase(formData: FormData) {
  await requirePermission("manage_purchases");
  const receiptFile = getOptionalFile(formData, "receipt_file");
  const supabase = await createClient();
  const purchaseNumber = await generateOrderNumber(supabase, "purchase");
  const parsed = parsePurchase(formData, purchaseNumber);
  const { data: purchase, error } = await supabase
    .from("purchases")
    .insert({
      notes: parsed.notes,
      payment_method: parsed.payment_method,
      purchase_date: parsed.purchase_date,
      purchase_number: parsed.purchase_number,
      receipt_path: parsed.receipt_path,
      supplier_id: parsed.supplier_id,
    })
    .select("id")
    .single();

  if (error) throw error;

  const rows = parsed.items.map((item) => ({ ...item, purchase_id: purchase.id }));
  const { error: itemsError } = await supabase.from("purchase_items").insert(rows);

  if (itemsError) throw itemsError;

  if (receiptFile) {
    const receiptPath = await uploadTransactionFile(receiptFile, `purchases/${purchase.id}/nota`);
    const { error: receiptError } = await supabase
      .from("purchases")
      .update({ receipt_path: receiptPath })
      .eq("id", purchase.id);

    if (receiptError) throw receiptError;
  }

  revalidatePath("/purchases");
  redirect(`/purchases/${purchase.id}`);
}

export async function updatePurchase(id: string, formData: FormData) {
  await requirePermission("manage_purchases");
  const receiptFile = getOptionalFile(formData, "receipt_file");
  const parsed = parsePurchase(formData);
  const supabase = await createClient();
  const { error } = await supabase.from("purchases").update({
    notes: parsed.notes,
    payment_method: parsed.payment_method,
    purchase_date: parsed.purchase_date,
    purchase_number: parsed.purchase_number,
    receipt_path: parsed.receipt_path,
    supplier_id: parsed.supplier_id,
  }).eq("id", id);

  if (error) throw error;

  await supabase.from("purchase_items").delete().eq("purchase_id", id);
  const rows = parsed.items.map((item) => ({ ...item, purchase_id: id }));
  const { error: itemsError } = await supabase.from("purchase_items").insert(rows);

  if (itemsError) throw itemsError;

  if (receiptFile) {
    const receiptPath = await uploadTransactionFile(receiptFile, `purchases/${id}/nota`);
    const { error: receiptError } = await supabase
      .from("purchases")
      .update({ receipt_path: receiptPath })
      .eq("id", id);

    if (receiptError) throw receiptError;
  }

  revalidatePath("/purchases");
  revalidatePath(`/purchases/${id}`);
  redirect(`/purchases/${id}`);
}

export async function deletePurchase(formData: FormData) {
  await requirePermission("manage_purchases");
  const id = String(formData.get("id") ?? "");
  const supabase = await createClient();
  const { error } = await supabase.from("purchases").delete().eq("id", id);

  if (error) throw error;

  revalidatePath("/purchases");
  redirect("/purchases");
}
