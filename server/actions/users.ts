"use server";

import { revalidatePath } from "next/cache";

import { USER_ROLES } from "@/lib/constants/roles";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import type { UserRole } from "@/types/app";
import { requirePermission } from "./require-permission";

const allowedRoles = new Set<UserRole>([USER_ROLES.admin, USER_ROLES.attendanceStaff]);

export async function createUser(formData: FormData) {
  await requirePermission("manage_users");
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const fullName = String(formData.get("full_name") ?? "").trim() || email;
  const password = String(formData.get("password") ?? "");
  const role = String(formData.get("role") ?? "") as UserRole;

  if (!email || password.length < 6 || !allowedRoles.has(role)) {
    throw new Error("Email, password, atau role user tidak valid.");
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase.auth.admin.createUser({
    email,
    email_confirm: true,
    password,
    user_metadata: { full_name: fullName },
  });

  if (error || !data.user) {
    throw new Error(error?.message ?? "Gagal membuat user.");
  }

  const { error: profileError } = await supabase.from("profiles").upsert({
    email,
    full_name: fullName,
    id: data.user.id,
    role,
  });

  if (profileError) {
    throw new Error("User dibuat, tetapi profile gagal disimpan.");
  }

  revalidatePath("/settings/users");
}

export async function updateUserProfile(formData: FormData) {
  await requirePermission("manage_users");
  const userId = String(formData.get("user_id") ?? "");
  const fullName = String(formData.get("full_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const role = String(formData.get("role") ?? "") as UserRole;

  if (!userId || !email || !allowedRoles.has(role)) {
    throw new Error("Data user tidak valid.");
  }

  await ensureAdminRemains(userId, role);

  const supabase = createAdminClient();
  const { error: authError } = await supabase.auth.admin.updateUserById(userId, {
    email,
    user_metadata: { full_name: fullName || email },
  });

  if (authError) throw new Error(authError.message);

  const { error } = await supabase
    .from("profiles")
    .update({ email, full_name: fullName || email, role })
    .eq("id", userId);

  if (error) throw new Error("Gagal memperbarui user.");

  revalidatePath("/settings/users");
}

export async function deleteUser(formData: FormData) {
  const profile = await requirePermission("manage_users");
  const userId = String(formData.get("user_id") ?? "");

  if (!userId || userId === profile.id) {
    throw new Error("User ini tidak bisa dihapus.");
  }

  await ensureAdminRemains(userId, USER_ROLES.attendanceStaff);

  const supabase = createAdminClient();
  const { error } = await supabase.auth.admin.deleteUser(userId);

  if (error) throw new Error(error.message);

  revalidatePath("/settings/users");
}

async function ensureAdminRemains(userId: string, nextRole: UserRole) {
  if (nextRole === USER_ROLES.admin) return;

  const supabase = await createClient();
  const { count } = await supabase
    .from("profiles")
    .select("id", { count: "exact", head: true })
    .eq("role", USER_ROLES.admin)
    .neq("id", userId);

  if (!count) {
    throw new Error("Minimal harus ada satu Admin aktif.");
  }
}
