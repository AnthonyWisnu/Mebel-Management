import { redirect } from "next/navigation";

import type { AppProfile } from "@/types/app";
import { USER_ROLES } from "@/lib/constants/roles";
import { createClient } from "./server";

export async function getCurrentProfile(): Promise<AppProfile | null> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  if (!userId) {
    return null;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, role")
    .eq("id", userId)
    .maybeSingle();

  return (
    profile ?? {
      full_name: null,
      id: userId,
      role: USER_ROLES.attendanceStaff,
    }
  );
}

export async function requireProfile() {
  const profile = await getCurrentProfile();

  if (!profile) {
    redirect("/login");
  }

  return profile;
}
