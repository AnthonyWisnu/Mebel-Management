import Link from "next/link";
import { Plus } from "lucide-react";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PurchasesTable } from "@/components/purchases/purchases-table";
import { Button } from "@/components/ui/button";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { getPurchasesList } from "@/server/queries/purchases";

export default async function PurchasesPage() {
  const profile = await requireProfile();

  if (!can(profile.role, "view_purchases")) {
    notFound();
  }

  const rows = await getPurchasesList();
  const canManage = can(profile.role, "manage_purchases");

  return (
    <PageContainer>
      <PageHeader
        action={canManage ? <Button asChild><Link href="/purchases/new"><Plus className="size-4" aria-hidden="true" />Tambah Pembelian</Link></Button> : null}
        description="Catat bahan, alat kerja, dan operasional."
        title="Pembelian"
      />
      <PurchasesTable rows={rows} />
    </PageContainer>
  );
}
