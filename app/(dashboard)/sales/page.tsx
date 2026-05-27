import Link from "next/link";
import { Plus } from "lucide-react";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { SalesTable } from "@/components/sales/sales-table";
import { Button } from "@/components/ui/button";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { getSalesList } from "@/server/queries/sales";

export default async function SalesPage() {
  const profile = await requireProfile();

  if (!can(profile.role, "view_sales")) {
    notFound();
  }

  const rows = await getSalesList();
  const canManageSales = can(profile.role, "manage_sales");

  return (
    <PageContainer>
      <PageHeader
        action={canManageSales ? (
          <Button asChild>
            <Link href="/sales/new">
              <Plus className="size-4" aria-hidden="true" />
              Tambah Pesanan
            </Link>
          </Button>
        ) : null}
        description="Catat pesanan penjualan dan pantau status pengerjaan."
        title="Pesanan Penjualan"
      />
      <SalesTable rows={rows} />
    </PageContainer>
  );
}
