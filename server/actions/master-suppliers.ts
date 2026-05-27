"use server";

import { revalidatePath } from "next/cache";

import { contactMasterSchema } from "@/lib/validations/master";
import { createClient } from "@/lib/supabase/server";
import { deleteMasterRow, toggleMasterStatus } from "./master-utils";
import { requirePermission } from "./require-permission";

const path = "/master/suppliers";

export async function createSupplier(formData: FormData) {
  await requirePermission("manage_master_data");
  const parsed = contactMasterSchema.parse(Object.fromEntries(formData));
  const supabase = await createClient();
  const { error } = await supabase.from("suppliers").insert(parsed);

  if (error) throw error;
  revalidatePath(path);
}

export async function deleteSupplier(formData: FormData) {
  await deleteMasterRow("suppliers", path, formData);
}

export async function toggleSupplierStatus(formData: FormData) {
  await toggleMasterStatus("suppliers", path, formData);
}
