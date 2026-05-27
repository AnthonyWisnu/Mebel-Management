import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { EmployeeSelect } from "./employee-select";
import type { EmployeeOption } from "./types";

type OvertimeFormProps = {
  action: (formData: FormData) => Promise<void>;
  defaultDate?: string;
  employees: EmployeeOption[];
  initialValue?: {
    amount: number;
    duration_hours: number;
    employee_id: string;
    notes: string | null;
    overtime_date: string;
  };
  submitLabel?: string;
};

export function OvertimeForm({
  action,
  defaultDate,
  employees,
  initialValue,
  submitLabel = "Simpan Lembur",
}: OvertimeFormProps) {
  const overtimeDate = initialValue?.overtime_date ?? defaultDate;

  return (
    <form action={action} className="grid gap-4 rounded-xl border border-border bg-[--surface] p-5 md:grid-cols-2">
      <EmployeeSelect employees={employees} value={initialValue?.employee_id} />
      <div className="space-y-1.5">
        <Label htmlFor="overtime_date">Tanggal</Label>
        <Input defaultValue={overtimeDate} id="overtime_date" name="overtime_date" required type="date" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="duration_hours">Durasi Jam</Label>
        <Input defaultValue={initialValue?.duration_hours} id="duration_hours" min="0" name="duration_hours" required step="0.5" type="number" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="amount">Nominal Lembur</Label>
        <Input defaultValue={initialValue?.amount} id="amount" min="0" name="amount" required type="number" />
      </div>
      <div className="space-y-1.5 md:col-span-2">
        <Label htmlFor="notes">Catatan</Label>
        <Textarea defaultValue={initialValue?.notes ?? undefined} id="notes" name="notes" />
      </div>
      <Button className="md:w-fit" type="submit">{submitLabel}</Button>
    </form>
  );
}
