"use server";

import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import type { PermissionKey } from "@/types/app";

export async function requirePermission(permission: PermissionKey) {
  const profile = await requireProfile();

  if (!can(profile.role, permission)) {
    throw new Error("Anda tidak memiliki akses untuk aksi ini.");
  }

  return profile;
}

export async function requireAdmin() {
  const profile = await requireProfile();

  if (profile.role !== "admin") {
    throw new Error("Aksi ini hanya untuk Admin.");
  }

  return profile;
}
