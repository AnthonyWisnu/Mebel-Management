import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { notFound } from "next/navigation";
import { MasterActionButtons } from "@/components/master/master-action-buttons";
import { MasterFilterForm } from "@/components/master/master-filter-form";
import { MasterNav } from "@/components/master/master-nav";
import { ActiveBadge, MasterTable } from "@/components/master/master-table";
import { SimpleNameForm } from "@/components/master/simple-name-form";
import { filterMasterRows, readMasterFilterValue } from "@/lib/filters/master";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import {
  createPurchaseCategory,
  deletePurchaseCategory,
  togglePurchaseCategoryStatus,
} from "@/server/actions/master-categories";
import { getPurchaseCategories } from "@/server/queries/master";

type MasterPageProps = {
  searchParams: Promise<{ q?: string | string[]; status?: string | string[] }>;
};

export default async function PurchaseCategoriesPage({ searchParams }: MasterPageProps) {
  const profile = await requireProfile();
  if (!can(profile.role, "view_master_data")) notFound();

  const filters = await searchParams;
  const categories = await getPurchaseCategories();
  const canManage = can(profile.role, "manage_master_data");
  const filteredCategories = filterMasterRows(categories, filters, (row) => row.name);

  return (
    <PageContainer>
      <PageHeader description="Kategori item pembelian per baris nota." title="Kategori Pembelian" />
      <MasterNav />
      {canManage ? (
        <div className="mb-6"><SimpleNameForm action={createPurchaseCategory} label="Nama Kategori" /></div>
      ) : null}
      <MasterFilterForm q={readMasterFilterValue(filters.q)} status={readMasterFilterValue(filters.status)} />
      <MasterTable
        actions={canManage ? (row) => (
          <MasterActionButtons deleteAction={deletePurchaseCategory} id={row.id} isActive={row.is_active} toggleAction={togglePurchaseCategoryStatus} />
        ) : undefined}
        columns={[
          { header: "Nama", render: (row) => row.name },
          { header: "Status", render: (row) => <ActiveBadge isActive={row.is_active} /> },
        ]}
        rows={filteredCategories}
      />
    </PageContainer>
  );
}
