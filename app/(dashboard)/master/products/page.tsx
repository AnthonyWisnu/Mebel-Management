import { PageHeader } from "@/components/common/page-header";
import { CurrencyCell } from "@/components/tables/currency-cell";
import { PageContainer } from "@/components/layout/page-container";
import { notFound } from "next/navigation";
import { MasterActionButtons } from "@/components/master/master-action-buttons";
import { MasterFilterForm } from "@/components/master/master-filter-form";
import { MasterNav } from "@/components/master/master-nav";
import { ActiveBadge, MasterTable } from "@/components/master/master-table";
import { ProductForm } from "@/components/master/product-form";
import { filterMasterRows, readMasterFilterValue } from "@/lib/filters/master";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { createProduct, deleteProduct, toggleProductStatus } from "@/server/actions/master-products";
import { getProducts } from "@/server/queries/master";

type MasterPageProps = {
  searchParams: Promise<{ q?: string | string[]; status?: string | string[] }>;
};

export default async function ProductsPage({ searchParams }: MasterPageProps) {
  const profile = await requireProfile();
  if (!can(profile.role, "view_master_data")) notFound();

  const filters = await searchParams;
  const products = await getProducts();
  const canManage = can(profile.role, "manage_master_data");
  const filteredProducts = filterMasterRows(
    products,
    filters,
    (row) => `${row.name} ${row.description ?? ""}`
  );

  return (
    <PageContainer>
      <PageHeader description="Template produk untuk mempercepat input pesanan." title="Master Produk" />
      <MasterNav />
      {canManage ? <div className="mb-6"><ProductForm action={createProduct} /></div> : null}
      <MasterFilterForm q={readMasterFilterValue(filters.q)} status={readMasterFilterValue(filters.status)} />
      <MasterTable
        actions={canManage ? (row) => (
          <MasterActionButtons deleteAction={deleteProduct} id={row.id} isActive={row.is_active} toggleAction={toggleProductStatus} />
        ) : undefined}
        columns={[
          { header: "Nama", render: (row) => row.name },
          { header: "Harga", render: (row) => <CurrencyCell value={Number(row.default_unit_price)} /> },
          { header: "Status", render: (row) => <ActiveBadge isActive={row.is_active} /> },
        ]}
        rows={filteredProducts}
      />
    </PageContainer>
  );
}
