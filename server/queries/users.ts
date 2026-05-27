import { createClient } from "@/lib/supabase/server";

export async function getUserSettingsRows() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id, email, full_name, role, created_at, updated_at")
    .order("email", { ascending: true, nullsFirst: false });

  if (error) {
    throw new Error("Gagal mengambil data user.");
  }

  return data ?? [];
}
