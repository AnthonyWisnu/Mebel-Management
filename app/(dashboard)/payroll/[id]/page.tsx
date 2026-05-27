import Link from "next/link";
import { notFound } from "next/navigation";
import { Banknote, Pencil } from "lucide-react";

import { BackButton } from "@/components/common/back-button";
import { MetricCard } from "@/components/common/metric-card";
import { PageHeader } from "@/components/common/page-header";
import { StatusBadge } from "@/components/common/status-badge";
import { PageContainer } from "@/components/layout/page-container";
import { PayrollItemsTable } from "@/components/payroll/payroll-items-table";
import { Button } from "@/components/ui/button";
import { formatRupiah } from "@/lib/formatters/currency";
import { formatWeekPeriod } from "@/lib/formatters/date";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { deleteWeeklyPayroll } from "@/server/actions/payroll";
import { getPayrollDetail } from "@/server/queries/payroll";

type PayrollDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PayrollDetailPage({ params }: PayrollDetailPageProps) {
  const profile = await requireProfile();
  if (!can(profile.role, "manage_payroll")) notFound();

  const { id } = await params;
  const detail = await getPayrollDetail(id);

  if (!detail) notFound();

  return (
    <PageContainer>
      <PageHeader
        action={<><BackButton href="/payroll" /><StatusBadge status={detail.payroll.status} /><Button asChild size="sm" variant="outline"><Link href={`/payroll/${id}/edit`}><Pencil className="size-4" aria-hidden="true" />Edit</Link></Button><form action={deleteWeeklyPayroll}><input name="id" type="hidden" value={id} /><Button size="sm" type="submit" variant="destructive">Hapus</Button></form></>}
        description={formatWeekPeriod(detail.payroll.period_start, detail.payroll.period_end)}
        title="Detail Gaji Mingguan"
      />
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <MetricCard icon={Banknote} label="Total gaji" value={formatRupiah(detail.total)} />
      </div>
      <PayrollItemsTable items={detail.items} />
    </PageContainer>
  );
}
