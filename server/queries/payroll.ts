import { format } from "date-fns";

import { calculatePayrollTotal } from "@/lib/calculations/payroll";
import { getWeekRange } from "@/lib/calculations/date-range";
import { createClient } from "@/lib/supabase/server";

function toDateInput(date: Date) {
  return format(date, "yyyy-MM-dd");
}

export async function getPayrollsList() {
  const supabase = await createClient();
  const [{ data: payrolls, error }, { data: items }] = await Promise.all([
    supabase.from("weekly_payrolls").select("*").order("period_start", { ascending: false }),
    supabase.from("weekly_payroll_items").select("payroll_id, total_salary"),
  ]);

  if (error) throw error;

  return (payrolls ?? []).map((payroll) => ({
    ...payroll,
    total_salary: (items ?? [])
      .filter((item) => item.payroll_id === payroll.id)
      .reduce((sum, item) => sum + Number(item.total_salary), 0),
  }));
}

export async function getPayrollFormData() {
  const { start, end } = getWeekRange(new Date());
  return getPayrollFormDataForPeriod(toDateInput(start), toDateInput(end));
}

export async function getPayrollFormDataForPeriod(periodStart: string, periodEnd: string) {
  const supabase = await createClient();
  const [{ data: employees }, { data: attendance }, { data: overtime }] = await Promise.all([
    supabase.from("employees").select("id, full_name").eq("is_active", true).order("full_name"),
    supabase
      .from("attendance_records")
      .select("employee_id, status")
      .gte("attendance_date", periodStart)
      .lte("attendance_date", periodEnd),
    supabase
      .from("overtime_records")
      .select("employee_id, amount")
      .gte("overtime_date", periodStart)
      .lte("overtime_date", periodEnd),
  ]);

  return {
    items: (employees ?? []).map((employee) => {
      const employeeAttendance = (attendance ?? []).filter((row) => row.employee_id === employee.id);
      const employeeOvertime = (overtime ?? []).filter((row) => row.employee_id === employee.id);

      return {
        attendance_count: employeeAttendance.filter((row) => row.status === "Hadir").length,
        base_salary: 0,
        bonus: 0,
        deduction: 0,
        employee_id: employee.id,
        employee_name: employee.full_name,
        overtime_amount: employeeOvertime.reduce((sum, row) => sum + Number(row.amount), 0),
        overtime_days: employeeOvertime.length,
      };
    }),
    periodEnd,
    periodStart,
  };
}

export async function getPayrollDetail(id: string) {
  const supabase = await createClient();
  const [{ data: payroll }, { data: items }, { data: employees }] = await Promise.all([
    supabase.from("weekly_payrolls").select("*").eq("id", id).single(),
    supabase.from("weekly_payroll_items").select("*").eq("payroll_id", id).order("created_at"),
    supabase.from("employees").select("id, full_name"),
  ]);

  if (!payroll) return null;

  const employeeMap = new Map((employees ?? []).map((employee) => [employee.id, employee.full_name]));
  const rows = (items ?? []).map((item) => ({
    ...item,
    employee_name: employeeMap.get(item.employee_id) ?? "-",
  }));

  return {
    items: rows,
    payroll,
    total: calculatePayrollTotal(rows),
  };
}
