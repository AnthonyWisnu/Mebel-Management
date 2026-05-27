import { ATTENDANCE_STATUSES } from "@/lib/constants/statuses";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { EmployeeSelect } from "./employee-select";
import type { EmployeeOption } from "./types";

type AttendanceFormProps = {
  action: (formData: FormData) => Promise<void>;
  defaultDate?: string;
  employees: EmployeeOption[];
  initialValue?: {
    attendance_date: string;
    employee_id: string;
    notes: string | null;
    status: string;
  };
  submitLabel?: string;
};

export function AttendanceForm({
  action,
  defaultDate,
  employees,
  initialValue,
  submitLabel = "Simpan Absensi",
}: AttendanceFormProps) {
  const attendanceDate = initialValue?.attendance_date ?? defaultDate;

  return (
    <form action={action} className="grid gap-4 rounded-xl border border-border bg-[--surface] p-5 md:grid-cols-2">
      <EmployeeSelect employees={employees} value={initialValue?.employee_id} />
      <div className="space-y-1.5">
        <Label htmlFor="attendance_date">Tanggal</Label>
        <Input defaultValue={attendanceDate} id="attendance_date" name="attendance_date" required type="date" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="status">Status</Label>
        <select className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm" defaultValue={initialValue?.status} id="status" name="status">
          {ATTENDANCE_STATUSES.map((status) => <option key={status}>{status}</option>)}
        </select>
      </div>
      <div className="space-y-1.5 md:col-span-2">
        <Label htmlFor="notes">Catatan</Label>
        <Textarea defaultValue={initialValue?.notes ?? undefined} id="notes" name="notes" />
      </div>
      <Button className="md:w-fit" type="submit">{submitLabel}</Button>
    </form>
  );
}
