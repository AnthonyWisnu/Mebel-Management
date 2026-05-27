import { createClient } from "@/lib/supabase/server";

export async function getAttendanceList() {
  const supabase = await createClient();
  const [{ data: records, error }, { data: employees }] = await Promise.all([
    supabase.from("attendance_records").select("*").order("attendance_date", { ascending: false }),
    supabase.from("employees").select("id, full_name"),
  ]);

  if (error) throw error;
  const employeeMap = new Map((employees ?? []).map((employee) => [employee.id, employee.full_name]));

  return (records ?? []).map((record) => ({
    ...record,
    employee_name: employeeMap.get(record.employee_id) ?? "-",
  }));
}

export async function getOvertimeList() {
  const supabase = await createClient();
  const [{ data: records, error }, { data: employees }] = await Promise.all([
    supabase.from("overtime_records").select("*").order("overtime_date", { ascending: false }),
    supabase.from("employees").select("id, full_name"),
  ]);

  if (error) throw error;
  const employeeMap = new Map((employees ?? []).map((employee) => [employee.id, employee.full_name]));

  return (records ?? []).map((record) => ({
    ...record,
    employee_name: employeeMap.get(record.employee_id) ?? "-",
  }));
}

export async function getAttendanceEmployees() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("employees")
    .select("id, full_name")
    .eq("is_active", true)
    .order("full_name");

  if (error) throw error;
  return data;
}

export async function getAttendanceRecord(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("attendance_records")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}

export async function getOvertimeRecord(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("overtime_records")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}
