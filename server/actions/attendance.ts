"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { attendanceSchema, overtimeSchema } from "@/lib/validations/attendance";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin, requirePermission } from "./require-permission";

export async function createAttendanceRecord(formData: FormData) {
  await requirePermission("manage_attendance");
  const parsed = attendanceSchema.parse(Object.fromEntries(formData));
  const supabase = await createClient();
  const { error } = await supabase.from("attendance_records").insert(parsed);

  if (error) throw error;
  revalidatePath("/attendance");
  redirect("/attendance");
}

export async function deleteAttendanceRecord(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const supabase = await createClient();
  const { error } = await supabase.from("attendance_records").delete().eq("id", id);

  if (error) throw error;
  revalidatePath("/attendance");
  redirect("/attendance");
}

export async function updateAttendanceRecord(id: string, formData: FormData) {
  await requireAdmin();
  const parsed = attendanceSchema.parse(Object.fromEntries(formData));
  const supabase = await createClient();
  const { error } = await supabase.from("attendance_records").update(parsed).eq("id", id);

  if (error) throw error;
  revalidatePath("/attendance");
  redirect("/attendance");
}

export async function createOvertimeRecord(formData: FormData) {
  await requirePermission("manage_overtime");
  const parsed = overtimeSchema.parse(Object.fromEntries(formData));
  const supabase = await createClient();
  const { error } = await supabase.from("overtime_records").insert(parsed);

  if (error) throw error;
  revalidatePath("/overtime");
  redirect("/overtime");
}

export async function deleteOvertimeRecord(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const supabase = await createClient();
  const { error } = await supabase.from("overtime_records").delete().eq("id", id);

  if (error) throw error;
  revalidatePath("/overtime");
  redirect("/overtime");
}

export async function updateOvertimeRecord(id: string, formData: FormData) {
  await requireAdmin();
  const parsed = overtimeSchema.parse(Object.fromEntries(formData));
  const supabase = await createClient();
  const { error } = await supabase.from("overtime_records").update(parsed).eq("id", id);

  if (error) throw error;
  revalidatePath("/overtime");
  redirect("/overtime");
}
