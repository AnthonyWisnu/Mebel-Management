import { notFound } from "next/navigation";

import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { ReportExportList } from "@/components/reports/report-export-list";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";

export default async function ReportsPage() {
  const profile = await requireProfile();

  if (!can(profile.role, "export_financial_reports")) {
    notFound();
  }

  return (
    <PageContainer>
      <PageHeader
        description="Export laporan utama ke Excel dengan sheet Data dan Info."
        title="Laporan"
      />
      <ReportExportList />
    </PageContainer>
  );
}
