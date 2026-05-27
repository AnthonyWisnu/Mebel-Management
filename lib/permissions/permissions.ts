import type { PermissionKey, UserRole } from "@/types/app";

const rolePermissions: Record<UserRole, PermissionKey[]> = {
  admin: [
    "view_master_data",
    "view_sales",
    "view_purchases",
    "view_payments",
    "view_financial_reports",
    "export_financial_reports",
    "manage_users",
    "manage_master_data",
    "manage_sales",
    "manage_payments",
    "manage_purchases",
    "manage_attendance",
    "manage_overtime",
    "manage_payroll",
    "view_order_profit",
  ],
  attendance_staff: [
    "view_master_data",
    "view_sales",
    "view_purchases",
    "manage_attendance",
    "manage_overtime",
  ],
};

export function can(role: UserRole, permission: PermissionKey) {
  return rolePermissions[role].includes(permission);
}
