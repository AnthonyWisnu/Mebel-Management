import { format } from "date-fns";

import { PageHeader } from "@/components/common/page-header";
import { AttendanceForm } from "@/components/attendance/attendance-form";
import { AttendanceTable } from "@/components/attendance/attendance-table";
import { PageContainer } from "@/components/layout/page-container";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import {
  createAttendanceRecord,
  deleteAttendanceRecord,
} from "@/server/actions/attendance";
import { getAttendanceEmployees, getAttendanceList } from "@/server/queries/attendance";

export default async function AttendancePage() {
  const profile = await requireProfile();
  const [employees, rows] = await Promise.all([getAttendanceEmployees(), getAttendanceList()]);
  const canCreate = can(profile.role, "manage_attendance");
  const canDelete = profile.role === "admin";
  const today = format(new Date(), "yyyy-MM-dd");

  return (
    <PageContainer>
      <PageHeader description="Catat kehadiran harian karyawan." title="Absensi" />
      {canCreate ? (
        <div className="mb-6">
          <AttendanceForm action={createAttendanceRecord} defaultDate={today} employees={employees} />
        </div>
      ) : null}
      <AttendanceTable
        deleteAction={canDelete ? deleteAttendanceRecord : undefined}
        editBasePath={canDelete ? "/attendance" : undefined}
        rows={rows}
      />
    </PageContainer>
  );
}
