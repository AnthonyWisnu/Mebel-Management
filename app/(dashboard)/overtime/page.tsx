import { format } from "date-fns";

import { PageHeader } from "@/components/common/page-header";
import { OvertimeForm } from "@/components/attendance/overtime-form";
import { OvertimeTable } from "@/components/attendance/overtime-table";
import { PageContainer } from "@/components/layout/page-container";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import {
  createOvertimeRecord,
  deleteOvertimeRecord,
} from "@/server/actions/attendance";
import { getAttendanceEmployees, getOvertimeList } from "@/server/queries/attendance";

export default async function OvertimePage() {
  const profile = await requireProfile();
  const [employees, rows] = await Promise.all([getAttendanceEmployees(), getOvertimeList()]);
  const canCreate = can(profile.role, "manage_overtime");
  const canDelete = profile.role === "admin";
  const today = format(new Date(), "yyyy-MM-dd");

  return (
    <PageContainer>
      <PageHeader description="Catat durasi dan nominal lembur manual." title="Lembur" />
      {canCreate ? (
        <div className="mb-6">
          <OvertimeForm action={createOvertimeRecord} defaultDate={today} employees={employees} />
        </div>
      ) : null}
      <OvertimeTable
        deleteAction={canDelete ? deleteOvertimeRecord : undefined}
        editBasePath={canDelete ? "/overtime" : undefined}
        rows={rows}
      />
    </PageContainer>
  );
}
