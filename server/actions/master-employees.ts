"use server";

import { revalidatePath } from "next/cache";

import { employeeSchema } from "@/lib/validations/master";
import { createClient } from "@/lib/supabase/server";
import { deleteMasterRow, toggleMasterStatus } from "./master-utils";
import { requirePermission } from "./require-permission";

const path = "/master/employees";

export async function createEmployee(formData: FormData) {
  await requirePermission("manage_master_data");
  const parsed = employeeSchema.parse(Object.fromEntries(formData));
  const supabase = await createClient();
  const { error } = await supabase.from("employees").insert(parsed);

  if (error) throw error;
  revalidatePath(path);
}

export async function deleteEmployee(formData: FormData) {
  await deleteMasterRow("employees", path, formData);
}

export async function toggleEmployeeStatus(formData: FormData) {
  await toggleMasterStatus("employees", path, formData);
}
