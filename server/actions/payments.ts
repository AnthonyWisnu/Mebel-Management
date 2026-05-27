"use server";

import { revalidatePath } from "next/cache";

import { calculatePaymentSummary } from "@/lib/calculations/payments";
import { calculateSalesSummary } from "@/lib/calculations/sales";
import { paymentFieldErrorsFromZod } from "@/lib/validations/payment-errors";
import {
  createSalesPaymentSchema,
  salesPaymentBaseSchema,
} from "@/lib/validations/payments";
import { createClient } from "@/lib/supabase/server";
import { getOptionalFile } from "@/lib/storage/files";
import { uploadTransactionFile } from "@/server/storage/transaction-files";
import type { PaymentActionResult } from "@/types/payment-form";
import { requirePermission } from "./require-permission";

async function getRemainingReceivable(supabase: Awaited<ReturnType<typeof createClient>>, saleId: string) {
  const [{ data: items, error: itemsError }, { data: payments, error: paymentsError }] =
    await Promise.all([
      supabase.from("sales_items").select("qty, unit_price, total_order_cost").eq("sale_id", saleId),
      supabase.from("sales_payments").select("amount").eq("sale_id", saleId),
    ]);

  if (itemsError) throw itemsError;
  if (paymentsError) throw paymentsError;

  const salesSummary = calculateSalesSummary(items ?? []);
  const paymentSummary = calculatePaymentSummary(salesSummary.totalSales, payments ?? []);

  return Math.max(paymentSummary.remainingReceivable, 0);
}

function paymentPayloadFromForm(formData: FormData) {
  return {
    amount: formData.get("amount"),
    notes: formData.get("notes"),
    payment_date: formData.get("payment_date"),
    payment_method: formData.get("payment_method"),
    proof_path: formData.get("proof_path") ?? undefined,
    sale_id: formData.get("sale_id"),
  };
}

export async function createSalesPayment(formData: FormData): Promise<PaymentActionResult> {
  await requirePermission("manage_payments");
  const proofFile = getOptionalFile(formData, "proof_file");
  const rawPayload = paymentPayloadFromForm(formData);
  const baseResult = salesPaymentBaseSchema.safeParse(rawPayload);

  if (!baseResult.success) {
    return { fieldErrors: paymentFieldErrorsFromZod(baseResult.error) };
  }

  const supabase = await createClient();
  const remainingReceivable = await getRemainingReceivable(supabase, baseResult.data.sale_id);
  const parsedResult = createSalesPaymentSchema(remainingReceivable).safeParse(rawPayload);

  if (!parsedResult.success) {
    return { fieldErrors: paymentFieldErrorsFromZod(parsedResult.error) };
  }

  const parsed = parsedResult.data;
  const { data: payment, error } = await supabase
    .from("sales_payments")
    .insert(parsed)
    .select("id, sale_id")
    .single();

  if (error) throw error;

  if (proofFile) {
    const proofPath = await uploadTransactionFile(proofFile, `payments/${payment.id}/bukti`);
    const { error: proofError } = await supabase
      .from("sales_payments")
      .update({ proof_path: proofPath })
      .eq("id", payment.id);

    if (proofError) throw proofError;
  }

  revalidatePath("/payments");
  revalidatePath("/receivables");
  revalidatePath(`/sales/${payment.sale_id}`);
}
