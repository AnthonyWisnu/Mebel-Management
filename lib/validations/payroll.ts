import { z } from "zod";

import { PAYROLL_STATUSES } from "@/lib/constants/statuses";
import {
  dateStringSchema,
  idSchema,
  nonNegativeNumberSchema,
  optionalTextSchema,
} from "./common";

export const payrollItemSchema = z
  .object({
    attendance_count: z.coerce.number().int().min(0),
    base_salary: nonNegativeNumberSchema,
    bonus: nonNegativeNumberSchema,
    deduction: nonNegativeNumberSchema,
    employee_id: idSchema,
    overtime_amount: nonNegativeNumberSchema,
    overtime_days: z.coerce.number().int().min(0),
  })
  .refine(
    (item) => item.base_salary + item.overtime_amount + item.bonus >= item.deduction,
    "Total gaji tidak boleh negatif."
  );

export const weeklyPayrollSchema = z.object({
  items: z.array(payrollItemSchema).min(1, "Minimal satu karyawan."),
  notes: optionalTextSchema,
  period_end: dateStringSchema,
  period_start: dateStringSchema,
  status: z.enum(PAYROLL_STATUSES),
});
