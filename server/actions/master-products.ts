"use server";

import { revalidatePath } from "next/cache";

import { productSchema } from "@/lib/validations/master";
import { createClient } from "@/lib/supabase/server";
import { deleteMasterRow, toggleMasterStatus } from "./master-utils";
import { requirePermission } from "./require-permission";

const path = "/master/products";

export async function createProduct(formData: FormData) {
  await requirePermission("manage_master_data");
  const parsed = productSchema.parse({
    default_unit_price: formData.get("default_unit_price"),
    description: formData.get("description"),
    name: formData.get("name"),
  });
  const supabase = await createClient();
  const { error } = await supabase.from("products").insert(parsed);

  if (error) throw error;
  revalidatePath(path);
}

export async function deleteProduct(formData: FormData) {
  await deleteMasterRow("products", path, formData);
}

export async function toggleProductStatus(formData: FormData) {
  await toggleMasterStatus("products", path, formData);
}
