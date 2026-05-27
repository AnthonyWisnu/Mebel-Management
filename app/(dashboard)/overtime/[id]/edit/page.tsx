import { notFound } from "next/navigation";

import { OvertimeForm } from "@/components/attendance/overtime-form";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { requireProfile } from "@/lib/supabase/auth";
import { updateOvertimeRecord } from "@/server/actions/attendance";
import {
  getAttendanceEmployees,
  getOvertimeRecord,
} from "@/server/queries/attendance";

type EditOvertimePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditOvertimePage({ params }: EditOvertimePageProps) {
  const profile = await requireProfile();
  if (profile.role !== "admin") notFound();

  const { id } = await params;
  const [record, employees] = await Promise.all([getOvertimeRecord(id), getAttendanceEmployees()]);

  if (!record) notFound();

  return (
    <PageContainer>
      <PageHeader description="Perbarui durasi dan nominal lembur." title="Edit Lembur" />
      <OvertimeForm
        action={updateOvertimeRecord.bind(null, id)}
        employees={employees}
        initialValue={{
          ...record,
          amount: Number(record.amount),
          duration_hours: Number(record.duration_hours),
        }}
        submitLabel="Simpan Perubahan"
      />
    </PageContainer>
  );
}
