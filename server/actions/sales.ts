"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import { saleSchema } from "@/lib/validations/sales";
import { createClient } from "@/lib/supabase/server";
import { PAYMENT_METHODS } from "@/lib/constants/payments";
import { ORDER_STATUSES } from "@/lib/constants/statuses";
import { getOptionalFile } from "@/lib/storage/files";
import { generateOrderNumber } from "@/lib/utils/generate-order-number";
import { uploadTransactionFile } from "@/server/storage/transaction-files";
import type { PaymentMethod } from "@/types/status";
import type { OrderStatus } from "@/types/status";
import { requirePermission } from "./require-permission";

type UpdateSaleStatusResult = {
  error?: string;
  success: boolean;
};

function parseInitialPayment(formData: FormData) {
  const amount = Number(formData.get("initial_payment_amount") ?? 0);
  const method = String(formData.get("initial_payment_method") ?? "Tunai");

  return {
    amount: Number.isFinite(amount) && amount > 0 ? amount : 0,
    method: PAYMENT_METHODS.includes(method as PaymentMethod)
      ? method as PaymentMethod
      : "Tunai",
  };
}

function mapSaleItemRows(items: ReturnType<typeof saleSchema.parse>["items"], saleId: string) {
  return items.map((item) => ({
    ...item,
    product_id: item.product_id ?? null,
    sale_id: saleId,
  }));
}

function isOrderStatus(value: string): value is OrderStatus {
  return ORDER_STATUSES.includes(value as OrderStatus);
}

export async function updateSaleStatus(
  id: string,
  status: OrderStatus
): Promise<UpdateSaleStatusResult> {
  await requirePermission("manage_sales");

  if (!isOrderStatus(status)) {
    return { error: "Status pesanan tidak valid.", success: false };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("sales")
    .update({ order_status: status })
    .eq("id", id);

  if (error) return { error: error.message, success: false };

  revalidatePath("/dashboard");
  revalidatePath("/sales");
  revalidatePath(`/sales/${id}`);

  return { success: true };
}

export async function createSale(formData: FormData) {
  await requirePermission("manage_sales");
  const receiptFile = getOptionalFile(formData, "receipt_file");
  const items = JSON.parse(String(formData.get("items") ?? "[]")) as unknown;
  const initialPayment = parseInitialPayment(formData);
  const supabase = await createClient();
  const orderNumber = await generateOrderNumber(supabase, "sale");
  const parsed = saleSchema.parse({
    customer_id: formData.get("customer_id"),
    items,
    notes: formData.get("notes"),
    order_number: orderNumber,
    order_status: formData.get("order_status"),
    sale_date: formData.get("sale_date"),
  });
  const { data: sale, error } = await supabase
    .from("sales")
    .insert({
      customer_id: parsed.customer_id,
      notes: parsed.notes,
      order_number: parsed.order_number,
      order_status: parsed.order_status,
      sale_date: parsed.sale_date,
    })
    .select("id")
    .single();

  if (error) throw error;

  const rows = mapSaleItemRows(parsed.items, sale.id);
  const { error: itemsError } = await supabase.from("sales_items").insert(rows);

  if (itemsError) throw itemsError;

  if (initialPayment.amount > 0) {
    const { error: paymentError } = await supabase.from("sales_payments").insert({
      amount: initialPayment.amount,
      notes: "Pembayaran awal saat membuat pesanan",
      payment_date: parsed.sale_date,
      payment_method: initialPayment.method,
      sale_id: sale.id,
    });

    if (paymentError) throw paymentError;
  }

  if (receiptFile) {
    const receiptPath = await uploadTransactionFile(receiptFile, `sales/${sale.id}/nota`);
    const { error: receiptError } = await supabase
      .from("sales")
      .update({ receipt_path: receiptPath })
      .eq("id", sale.id);

    if (receiptError) throw receiptError;
  }

  revalidatePath("/sales");
  revalidatePath("/payments");
  revalidatePath("/receivables");
  redirect(`/sales/${sale.id}`);
}

export async function updateSale(id: string, formData: FormData) {
  await requirePermission("manage_sales");
  const receiptFile = getOptionalFile(formData, "receipt_file");
  const items = JSON.parse(String(formData.get("items") ?? "[]")) as unknown;
  const parsed = saleSchema.parse({
    customer_id: formData.get("customer_id"),
    items,
    notes: formData.get("notes"),
    order_number: formData.get("order_number"),
    order_status: formData.get("order_status"),
    sale_date: formData.get("sale_date"),
  });
  const supabase = await createClient();
  const { error } = await supabase.from("sales").update({
    customer_id: parsed.customer_id,
    notes: parsed.notes,
    order_number: parsed.order_number,
    order_status: parsed.order_status,
    sale_date: parsed.sale_date,
  }).eq("id", id);

  if (error) throw error;

  const rows = mapSaleItemRows(parsed.items, id);
  const { error: deleteError } = await supabase.from("sales_items").delete().eq("sale_id", id);

  if (deleteError) throw deleteError;

  const { error: itemsError } = await supabase.from("sales_items").insert(rows);

  if (itemsError) throw itemsError;

  if (receiptFile) {
    const receiptPath = await uploadTransactionFile(receiptFile, `sales/${id}/nota`);
    const { error: receiptError } = await supabase
      .from("sales")
      .update({ receipt_path: receiptPath })
      .eq("id", id);

    if (receiptError) throw receiptError;
  }

  revalidatePath("/sales");
  revalidatePath(`/sales/${id}`);
  redirect(`/sales/${id}`);
}
