import type { SeedClient } from "./client";
import { currentWeekRange, paidAtThisWeek } from "./dates";
import { employeeIds } from "./master";

const payrollId = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa1";

export async function seedHr(supabase: SeedClient) {
  const week = currentWeekRange();
  console.log("Seeding attendance_records");
  await must(supabase.from("attendance_records").upsert(attendanceRows(week.days), { onConflict: "employee_id,attendance_date" }));
  console.log("Seeding overtime_records");
  await must(supabase.from("overtime_records").upsert(overtimeRows(week.days), { onConflict: "id" }));
  console.log("Seeding weekly_payrolls");
  const payroll = await ensurePayroll(supabase, week.start, week.end);
  console.log("Seeding weekly_payroll_items");
  await must(supabase.from("weekly_payroll_items").upsert(payrollItems(payroll.id), { onConflict: "payroll_id,employee_id" }));
}

function attendanceRows(days: string[]) {
  return employeeIds.flatMap((employeeId, employeeIndex) =>
    days.map((day, dayIndex) => ({
      id: `bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbb${employeeIndex + 1}${dayIndex + 1}01`,
      employee_id: employeeId,
      attendance_date: day,
      status: statusFor(employeeIndex, dayIndex),
      notes: "Absensi dummy minggu ini",
    }))
  );
}

function statusFor(employeeIndex: number, dayIndex: number) {
  if ((employeeIndex === 2 && dayIndex === 3) || (employeeIndex === 5 && dayIndex === 1)) return "Izin";
  if (employeeIndex === 6 && dayIndex === 4) return "Tidak Hadir";
  return "Hadir";
}

function overtimeRows(days: string[]) {
  return employeeIds.map((employee_id, index) => ({
    id: `cccccccc-cccc-4ccc-8ccc-cccccccccc0${index + 1}`,
    employee_id,
    overtime_date: days[index % days.length],
    duration_hours: [2, 1.5, 3, 2.5, 1, 2, 3.5][index],
    amount: [75000, 50000, 120000, 90000, 50000, 80000, 150000][index],
    notes: "Lembur penyelesaian pesanan",
  }));
}

async function ensurePayroll(supabase: SeedClient, period_start: string, period_end: string) {
  const { data: existing, error } = await supabase
    .from("weekly_payrolls")
    .select("id")
    .eq("period_start", period_start)
    .eq("period_end", period_end)
    .maybeSingle();
  if (error) throw error;
  if (existing) return existing;

  const { data, error: insertError } = await supabase
    .from("weekly_payrolls")
    .insert({ id: payrollId, period_start, period_end, status: "Dibayar", paid_at: paidAtThisWeek(), notes: "Payroll dummy minggu ini" })
    .select("id")
    .single();
  if (insertError) throw insertError;
  return data;
}

function payrollItems(payroll_id: string) {
  return employeeIds.map((employee_id, index) => ({
    id: `dddddddd-dddd-4ddd-8ddd-dddddddddd0${index + 1}`,
    payroll_id,
    employee_id,
    attendance_count: [5, 5, 4, 5, 5, 4, 4][index],
    overtime_days: [1, 1, 1, 1, 1, 1, 1][index],
    base_salary: [1200000, 950000, 1100000, 650000, 1500000, 1000000, 900000][index],
    overtime_amount: [75000, 50000, 120000, 90000, 50000, 80000, 150000][index],
    bonus: [50000, 0, 25000, 0, 100000, 0, 0][index],
    deduction: [0, 0, 0, 0, 0, 25000, 50000][index],
  }));
}

async function must<T>(promise: PromiseLike<{ error: T | null }>) {
  const { error } = await promise;
  if (error) throw error;
}
