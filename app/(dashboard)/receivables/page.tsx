import { notFound } from "next/navigation";

import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { ReceivablesTable } from "@/components/payments/receivables-table";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { getReceivablesList } from "@/server/queries/payments";

export default async function ReceivablesPage() {
  const profile = await requireProfile();

  if (!can(profile.role, "view_payments")) {
    notFound();
  }

  const rows = await getReceivablesList();

  return (
    <PageContainer>
      <PageHeader
        description="Piutang aktif dihitung otomatis dari total pesanan dikurangi pembayaran."
        title="Piutang"
      />
      <ReceivablesTable rows={rows} />
    </PageContainer>
  );
}
