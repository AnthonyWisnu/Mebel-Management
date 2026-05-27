import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { notFound } from "next/navigation";
import { EmployeeForm } from "@/components/master/employee-form";
import { MasterActionButtons } from "@/components/master/master-action-buttons";
import { MasterFilterForm } from "@/components/master/master-filter-form";
import { MasterNav } from "@/components/master/master-nav";
import { ActiveBadge, MasterTable } from "@/components/master/master-table";
import { filterMasterRows, readMasterFilterValue } from "@/lib/filters/master";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { createEmployee, deleteEmployee, toggleEmployeeStatus } from "@/server/actions/master-employees";
import { getEmployees } from "@/server/queries/master";

type MasterPageProps = {
  searchParams: Promise<{ q?: string | string[]; status?: string | string[] }>;
};

export default async function EmployeesPage({ searchParams }: MasterPageProps) {
  const profile = await requireProfile();
  if (!can(profile.role, "view_master_data")) notFound();

  const filters = await searchParams;
  const employees = await getEmployees();
  const canManage = can(profile.role, "manage_master_data");
  const filteredEmployees = filterMasterRows(
    employees,
    filters,
    (row) => `${row.full_name} ${row.phone ?? ""} ${row.address ?? ""}`
  );

  return (
    <PageContainer>
      <PageHeader description="Data karyawan untuk absensi, lembur, dan gaji." title="Master Karyawan" />
      <MasterNav />
      {canManage ? <div className="mb-6"><EmployeeForm action={createEmployee} /></div> : null}
      <MasterFilterForm q={readMasterFilterValue(filters.q)} status={readMasterFilterValue(filters.status)} />
      <MasterTable
        actions={canManage ? (row) => (
          <MasterActionButtons deleteAction={deleteEmployee} id={row.id} isActive={row.is_active} toggleAction={toggleEmployeeStatus} />
        ) : undefined}
        columns={[
          { header: "Nama", render: (row) => row.full_name },
          { header: "Telepon", render: (row) => row.phone ?? "-" },
          { header: "Status", render: (row) => <ActiveBadge isActive={row.is_active} /> },
        ]}
        rows={filteredEmployees}
      />
    </PageContainer>
  );
}
