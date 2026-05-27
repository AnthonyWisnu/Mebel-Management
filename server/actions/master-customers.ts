"use server";

import { revalidatePath } from "next/cache";

import { contactMasterSchema } from "@/lib/validations/master";
import { createClient } from "@/lib/supabase/server";
import { deleteMasterRow, toggleMasterStatus } from "./master-utils";
import { requirePermission } from "./require-permission";

const path = "/master/customers";

export async function createCustomer(formData: FormData) {
  await requirePermission("manage_master_data");
  const parsed = contactMasterSchema.parse(Object.fromEntries(formData));
  const supabase = await createClient();
  const { error } = await supabase.from("customers").insert(parsed);

  if (error) throw error;
  revalidatePath(path);
}

export async function deleteCustomer(formData: FormData) {
  await deleteMasterRow("customers", path, formData);
}

export async function toggleCustomerStatus(formData: FormData) {
  await toggleMasterStatus("customers", path, formData);
}
