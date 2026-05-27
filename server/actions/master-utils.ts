"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { requirePermission } from "./require-permission";

type MasterTable =
  | "customers"
  | "employees"
  | "products"
  | "purchase_categories"
  | "suppliers";

export async function deleteMasterRow(table: MasterTable, path: string, formData: FormData) {
  await requirePermission("manage_master_data");
  const id = String(formData.get("id") ?? "");
  const supabase = await createClient();
  const { error } = await supabase.from(table).update({ is_active: false }).eq("id", id);

  if (error) throw error;
  revalidatePath(path);
}

export async function toggleMasterStatus(table: MasterTable, path: string, formData: FormData) {
  await requirePermission("manage_master_data");
  const id = String(formData.get("id") ?? "");
  const isActive = String(formData.get("is_active")) === "true";
  const supabase = await createClient();
  const { error } = await supabase.from(table).update({ is_active: !isActive }).eq("id", id);

  if (error) throw error;
  revalidatePath(path);
}
