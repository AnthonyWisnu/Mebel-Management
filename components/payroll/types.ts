export type PayrollFormItem = {
  attendance_count: number;
  base_salary: number;
  bonus: number;
  deduction: number;
  employee_id: string;
  employee_name: string;
  overtime_amount: number;
  overtime_days: number;
};

export type PayrollFormInitialValue = {
  items: PayrollFormItem[];
  notes: string | null;
  period_end: string;
  period_start: string;
  status: string;
};
