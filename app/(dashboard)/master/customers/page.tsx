import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { notFound } from "next/navigation";
import { ContactMasterForm } from "@/components/master/contact-master-form";
import { MasterActionButtons } from "@/components/master/master-action-buttons";
import { MasterFilterForm } from "@/components/master/master-filter-form";
import { MasterNav } from "@/components/master/master-nav";
import { ActiveBadge, MasterTable } from "@/components/master/master-table";
import { filterMasterRows, readMasterFilterValue } from "@/lib/filters/master";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { createCustomer, deleteCustomer, toggleCustomerStatus } from "@/server/actions/master-customers";
import { getCustomers } from "@/server/queries/master";

type MasterPageProps = {
  searchParams: Promise<{ q?: string | string[]; status?: string | string[] }>;
};

export default async function CustomersPage({ searchParams }: MasterPageProps) {
  const profile = await requireProfile();
  if (!can(profile.role, "view_master_data")) notFound();

  const filters = await searchParams;
  const customers = await getCustomers();
  const canManage = can(profile.role, "manage_master_data");
  const filteredCustomers = filterMasterRows(
    customers,
    filters,
    (row) => `${row.name} ${row.phone ?? ""} ${row.address ?? ""}`
  );

  return (
    <PageContainer>
      <PageHeader description="Data pelanggan untuk pesanan penjualan." title="Master Pelanggan" />
      <MasterNav />
      {canManage ? (
        <div className="mb-6"><ContactMasterForm action={createCustomer} nameLabel="Nama Pelanggan" /></div>
      ) : null}
      <MasterFilterForm q={readMasterFilterValue(filters.q)} status={readMasterFilterValue(filters.status)} />
      <MasterTable
        actions={canManage ? (row) => (
          <MasterActionButtons deleteAction={deleteCustomer} id={row.id} isActive={row.is_active} toggleAction={toggleCustomerStatus} />
        ) : undefined}
        columns={[
          { header: "Nama", render: (row) => row.name },
          { header: "Telepon", render: (row) => row.phone ?? "-" },
          { header: "Status", render: (row) => <ActiveBadge isActive={row.is_active} /> },
        ]}
        rows={filteredCustomers}
      />
    </PageContainer>
  );
}
