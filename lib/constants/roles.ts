import type { UserRole } from "@/types/app";

export const USER_ROLES = {
  admin: "admin",
  attendanceStaff: "attendance_staff",
} as const satisfies Record<string, UserRole>;

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  admin: "Admin",
  attendance_staff: "Staff Absensi",
};
