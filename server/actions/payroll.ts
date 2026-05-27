"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { weeklyPayrollSchema } from "@/lib/validations/payroll";
import { createClient } from "@/lib/supabase/server";
import { requirePermission } from "./require-permission";

function parsePayroll(formData: FormData) {
  return weeklyPayrollSchema.parse({
    items: JSON.parse(String(formData.get("items") ?? "[]")) as unknown,
    notes: formData.get("notes"),
    period_end: formData.get("period_end"),
    period_start: formData.get("period_start"),
    status: formData.get("status"),
  });
}

function paidAt(status: string) {
  return status === "Dibayar" ? new Date().toISOString() : null;
}

export async function createWeeklyPayroll(formData: FormData) {
  await requirePermission("manage_payroll");
  const parsed = parsePayroll(formData);
  const supabase = await createClient();
  const { data: payroll, error } = await supabase
    .from("weekly_payrolls")
    .insert({
      notes: parsed.notes,
      paid_at: paidAt(parsed.status),
      period_end: parsed.period_end,
      period_start: parsed.period_start,
      status: parsed.status,
    })
    .select("id")
    .single();

  if (error) throw error;

  const rows = parsed.items.map((item) => ({ ...item, payroll_id: payroll.id }));
  const { error: itemsError } = await supabase.from("weekly_payroll_items").insert(rows);

  if (itemsError) throw itemsError;

  revalidatePath("/payroll");
  redirect(`/payroll/${payroll.id}`);
}

export async function updateWeeklyPayroll(id: string, formData: FormData) {
  await requirePermission("manage_payroll");
  const parsed = parsePayroll(formData);
  const supabase = await createClient();
  const { error } = await supabase.from("weekly_payrolls").update({
    notes: parsed.notes,
    paid_at: paidAt(parsed.status),
    period_end: parsed.period_end,
    period_start: parsed.period_start,
    status: parsed.status,
  }).eq("id", id);

  if (error) throw error;

  await supabase.from("weekly_payroll_items").delete().eq("payroll_id", id);
  const rows = parsed.items.map((item) => ({ ...item, payroll_id: id }));
  const { error: itemsError } = await supabase.from("weekly_payroll_items").insert(rows);

  if (itemsError) throw itemsError;

  revalidatePath("/payroll");
  revalidatePath(`/payroll/${id}`);
  redirect(`/payroll/${id}`);
}

export async function deleteWeeklyPayroll(formData: FormData) {
  await requirePermission("manage_payroll");
  const id = String(formData.get("id") ?? "");
  const supabase = await createClient();
  const { error } = await supabase.from("weekly_payrolls").delete().eq("id", id);

  if (error) throw error;

  revalidatePath("/payroll");
  redirect("/payroll");
}
