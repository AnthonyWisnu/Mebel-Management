import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PayrollsTable } from "@/components/payroll/payrolls-table";
import { Button } from "@/components/ui/button";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { getPayrollsList } from "@/server/queries/payroll";

export default async function PayrollPage() {
  const profile = await requireProfile();
  if (!can(profile.role, "manage_payroll")) notFound();

  const rows = await getPayrollsList();

  return (
    <PageContainer>
      <PageHeader
        action={<Button asChild><Link href="/payroll/new"><Plus className="size-4" aria-hidden="true" />Buat Periode</Link></Button>}
        description="Kelola gaji mingguan periode Senin sampai Minggu."
        title="Gaji Mingguan"
      />
      <PayrollsTable rows={rows} />
    </PageContainer>
  );
}
