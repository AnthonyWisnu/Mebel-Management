import { notFound } from "next/navigation";

import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PayrollForm } from "@/components/payroll/payroll-form";
import type { PayrollFormItem } from "@/components/payroll/types";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { updateWeeklyPayroll } from "@/server/actions/payroll";
import { getPayrollDetail } from "@/server/queries/payroll";

type EditPayrollPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPayrollPage({ params }: EditPayrollPageProps) {
  const profile = await requireProfile();
  if (!can(profile.role, "manage_payroll")) notFound();

  const { id } = await params;
  const detail = await getPayrollDetail(id);

  if (!detail) notFound();

  const items: PayrollFormItem[] = detail.items.map((item) => ({
    attendance_count: item.attendance_count,
    base_salary: Number(item.base_salary),
    bonus: Number(item.bonus),
    deduction: Number(item.deduction),
    employee_id: item.employee_id,
    employee_name: item.employee_name,
    overtime_amount: Number(item.overtime_amount),
    overtime_days: item.overtime_days,
  }));

  return (
    <PageContainer>
      <PageHeader description="Perbarui nilai gaji, bonus, potongan, dan status." title="Edit Gaji Mingguan" />
      <PayrollForm
        action={updateWeeklyPayroll.bind(null, id)}
        initialValue={{
          items,
          notes: detail.payroll.notes,
          period_end: detail.payroll.period_end,
          period_start: detail.payroll.period_start,
          status: detail.payroll.status,
        }}
        submitLabel="Simpan Perubahan"
      />
    </PageContainer>
  );
}
