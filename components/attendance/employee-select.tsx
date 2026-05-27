import { Label } from "@/components/ui/label";
import type { EmployeeOption } from "./types";

type EmployeeSelectProps = {
  employees: EmployeeOption[];
  value?: string;
};

export function EmployeeSelect({ employees, value }: EmployeeSelectProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor="employee_id">Karyawan</Label>
      <select
        className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm"
        id="employee_id"
        name="employee_id"
        required
        defaultValue={value}
      >
        <option value="">Pilih karyawan</option>
        {employees.map((employee) => (
          <option key={employee.id} value={employee.id}>{employee.full_name}</option>
        ))}
      </select>
    </div>
  );
}
