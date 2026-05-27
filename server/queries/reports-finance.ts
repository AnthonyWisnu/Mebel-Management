import { formatReportDate, formatReportPeriod } from "@/lib/export/report-formatters";
import type { ReportFilter } from "@/lib/reports/filter";
import { createClient } from "@/lib/supabase/server";

export async function getPayrollReportRows(filter: ReportFilter) {
  const supabase = await createClient();
  const [{ data: payrolls }, { data: items }, { data: employees }] = await Promise.all([
    supabase
      .from("weekly_payrolls")
      .select("*")
      .gte("period_start", filter.startDate)
      .lte("period_start", filter.endDate)
      .order("period_start", { ascending: false }),
    supabase.from("weekly_payroll_items").select("*"),
    supabase.from("employees").select("id, full_name"),
  ]);
  const employeeMap = new Map((employees ?? []).map((row) => [row.id, row.full_name]));
  const payrollMap = new Map((payrolls ?? []).map((payroll) => [payroll.id, payroll]));

  return (items ?? []).filter((item) => payrollMap.has(item.payroll_id)).map((item) => {
    const payroll = payrollMap.get(item.payroll_id);

    return {
      bonus: Number(item.bonus),
      gaji_pokok: Number(item.base_salary),
      hadir: item.attendance_count,
      karyawan: employeeMap.get(item.employee_id) ?? "-",
      lembur: item.overtime_days,
      periode: formatReportPeriod(payroll?.period_start, payroll?.period_end),
      potongan: Number(item.deduction),
      status: payroll?.status ?? "-",
      total_gaji: Number(item.total_salary),
      uang_lembur: Number(item.overtime_amount),
    };
  });
}

export async function getCashFlowReportRows(filter: ReportFilter) {
  const supabase = await createClient();
  const [{ data: payments }, { data: purchases }, { data: purchaseItems }, { data: payrolls }, { data: payrollItems }] =
    await Promise.all([
      supabase
        .from("sales_payments")
        .select("*")
        .gte("payment_date", filter.startDate)
        .lte("payment_date", filter.endDate),
      supabase
        .from("purchases")
        .select("id, purchase_number, purchase_date")
        .gte("purchase_date", filter.startDate)
        .lte("purchase_date", filter.endDate),
      supabase.from("purchase_items").select("purchase_id, qty, unit_price"),
      supabase
        .from("weekly_payrolls")
        .select("id, period_start, period_end, paid_at")
        .gte("paid_at", filter.startDate)
        .lte("paid_at", filter.endDate),
      supabase.from("weekly_payroll_items").select("payroll_id, total_salary"),
    ]);
  const payrollRows = (payrolls ?? []).flatMap((payroll) => {
    if (!payroll.paid_at) return [];

    return [{
      jenis: "Kas Keluar",
      kategori: "Gaji",
      keterangan: formatReportPeriod(payroll.period_start, payroll.period_end),
      nominal: (payrollItems ?? [])
        .filter((item) => item.payroll_id === payroll.id)
        .reduce((sum, item) => sum + Number(item.total_salary), 0),
      tanggal: formatReportDate(payroll.paid_at),
    }];
  });

  return [
    ...(payments ?? []).map((payment) => ({
      jenis: "Kas Masuk",
      kategori: "Pembayaran Pelanggan",
      keterangan: payment.notes ?? payment.payment_method,
      nominal: Number(payment.amount),
      tanggal: formatReportDate(payment.payment_date),
    })),
    ...(purchases ?? []).map((purchase) => ({
      jenis: "Kas Keluar",
      kategori: "Pembelian",
      keterangan: purchase.purchase_number,
      nominal: (purchaseItems ?? [])
        .filter((item) => item.purchase_id === purchase.id)
        .reduce((sum, item) => sum + Number(item.qty) * Number(item.unit_price), 0),
      tanggal: formatReportDate(purchase.purchase_date),
    })),
    ...payrollRows,
  ];
}
