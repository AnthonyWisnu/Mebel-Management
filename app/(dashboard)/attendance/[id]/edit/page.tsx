import { notFound } from "next/navigation";

import { AttendanceForm } from "@/components/attendance/attendance-form";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { requireProfile } from "@/lib/supabase/auth";
import { updateAttendanceRecord } from "@/server/actions/attendance";
import {
  getAttendanceEmployees,
  getAttendanceRecord,
} from "@/server/queries/attendance";

type EditAttendancePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditAttendancePage({ params }: EditAttendancePageProps) {
  const profile = await requireProfile();
  if (profile.role !== "admin") notFound();

  const { id } = await params;
  const [record, employees] = await Promise.all([getAttendanceRecord(id), getAttendanceEmployees()]);

  if (!record) notFound();

  return (
    <PageContainer>
      <PageHeader description="Perbarui data absensi karyawan." title="Edit Absensi" />
      <AttendanceForm
        action={updateAttendanceRecord.bind(null, id)}
        employees={employees}
        initialValue={record}
        submitLabel="Simpan Perubahan"
      />
    </PageContainer>
  );
}
