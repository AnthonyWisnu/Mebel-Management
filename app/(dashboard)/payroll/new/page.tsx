import { notFound } from "next/navigation";

import { BackButton } from "@/components/common/back-button";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PayrollForm } from "@/components/payroll/payroll-form";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { createWeeklyPayroll } from "@/server/actions/payroll";
import { getPayrollFormData } from "@/server/queries/payroll";

export default async function NewPayrollPage() {
  const profile = await requireProfile();
  if (!can(profile.role, "manage_payroll")) notFound();

  const data = await getPayrollFormData();

  return (
    <PageContainer>
      <PageHeader
        action={<BackButton href="/payroll" />}
        description="Rekap hadir dan lembur diambil dari periode minggu berjalan."
        title="Buat Gaji Mingguan"
      />
      <PayrollForm
        action={createWeeklyPayroll}
        initialValue={{
          items: data.items,
          notes: null,
          period_end: data.periodEnd,
          period_start: data.periodStart,
          status: "Draft",
        }}
      />
    </PageContainer>
  );
}
