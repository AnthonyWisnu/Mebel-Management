import { z } from "zod";

import { ATTENDANCE_STATUSES } from "@/lib/constants/statuses";
import {
  dateStringSchema,
  idSchema,
  nonNegativeNumberSchema,
  optionalTextSchema,
} from "./common";

export const attendanceSchema = z.object({
  attendance_date: dateStringSchema,
  employee_id: idSchema,
  notes: optionalTextSchema,
  status: z.enum(ATTENDANCE_STATUSES),
});

export const overtimeSchema = z.object({
  amount: nonNegativeNumberSchema,
  duration_hours: nonNegativeNumberSchema,
  employee_id: idSchema,
  notes: optionalTextSchema,
  overtime_date: dateStringSchema,
});
