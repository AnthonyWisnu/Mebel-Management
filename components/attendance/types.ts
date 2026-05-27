import type { AttendanceStatus } from "@/types/status";

export type EmployeeOption = {
  full_name: string;
  id: string;
};

export type AttendanceTableRow = {
  attendance_date: string;
  employee_name: string;
  id: string;
  notes: string | null;
  status: AttendanceStatus;
};

export type OvertimeTableRow = {
  amount: number;
  duration_hours: number;
  employee_name: string;
  id: string;
  notes: string | null;
  overtime_date: string;
};
