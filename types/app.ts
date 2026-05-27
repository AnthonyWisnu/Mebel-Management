export type UserRole = "admin" | "attendance_staff";

export type AppProfile = {
  id: string;
  full_name: string | null;
  role: UserRole;
};

export type PermissionKey =
  | "view_master_data"
  | "view_sales"
  | "view_purchases"
  | "view_payments"
  | "view_financial_reports"
  | "export_financial_reports"
  | "manage_users"
  | "manage_master_data"
  | "manage_sales"
  | "manage_payments"
  | "manage_purchases"
  | "manage_attendance"
  | "manage_overtime"
  | "manage_payroll"
  | "view_order_profit";
