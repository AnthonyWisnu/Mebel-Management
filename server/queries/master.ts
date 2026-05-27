import { createClient } from "@/lib/supabase/server";

export async function getProducts() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("id, name, description, default_unit_price, is_active")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function getCustomers() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("customers")
    .select("id, name, phone, address, notes, is_active")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function getSuppliers() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("suppliers")
    .select("id, name, phone, address, notes, is_active")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function getEmployees() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("employees")
    .select("id, full_name, phone, address, notes, is_active")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function getPurchaseCategories() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("purchase_categories")
    .select("id, name, is_active")
    .order("name");

  if (error) throw error;
  return data;
}
