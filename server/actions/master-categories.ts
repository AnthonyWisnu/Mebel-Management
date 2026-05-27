"use server";

import { revalidatePath } from "next/cache";

import { purchaseCategorySchema } from "@/lib/validations/master";
import { createClient } from "@/lib/supabase/server";
import { deleteMasterRow, toggleMasterStatus } from "./master-utils";
import { requirePermission } from "./require-permission";

const path = "/master/purchase-categories";

export async function createPurchaseCategory(formData: FormData) {
  await requirePermission("manage_master_data");
  const parsed = purchaseCategorySchema.parse(Object.fromEntries(formData));
  const supabase = await createClient();
  const { error } = await supabase.from("purchase_categories").insert(parsed);

  if (error) throw error;
  revalidatePath(path);
}

export async function deletePurchaseCategory(formData: FormData) {
  await deleteMasterRow("purchase_categories", path, formData);
}

export async function togglePurchaseCategoryStatus(formData: FormData) {
  await toggleMasterStatus("purchase_categories", path, formData);
}
