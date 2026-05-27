import type {
  AttendanceStatus,
  OrderStatus,
  PayrollStatus,
  PaymentMethod,
} from "@/types/status";
import type { UserRole } from "@/types/app";

export type Id = string;
export type Timestamp = string;

export type Profile = {
  id: Id;
  email: string | null;
  full_name: string | null;
  role: UserRole;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type MasterEntity = {
  id: Id;
  name: string;
  is_active: boolean;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type Product = MasterEntity & {
  default_unit_price: number;
  description: string | null;
};

export type Customer = MasterEntity & { address: string | null; notes: string | null; phone: string | null };
export type Supplier = Customer;
export type Employee = Omit<Customer, "name"> & { full_name: string };
export type PurchaseCategoryRow = MasterEntity;

export type Sale = {
  id: Id;
  order_number: string;
  customer_id: Id;
  sale_date: string;
  order_status: OrderStatus;
  notes: string | null;
  receipt_path: string | null;
  created_by: Id | null;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type SaleItem = {
  id: Id;
  sale_id: Id;
  product_id: Id | null;
  product_name: string;
  custom_description: string | null;
  qty: number;
  unit_price: number;
  line_total: number;
  total_order_cost: number;
  cost_notes: string | null;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type SalePayment = {
  id: Id;
  sale_id: Id;
  payment_date: string;
  amount: number;
  payment_method: PaymentMethod;
  proof_path: string | null;
  notes: string | null;
  created_by: Id | null;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type Purchase = {
  id: Id;
  purchase_number: string;
  supplier_id: Id | null;
  purchase_date: string;
  payment_method: PaymentMethod;
  notes: string | null;
  receipt_path: string | null;
  created_by: Id | null;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type PurchaseItem = {
  id: Id;
  purchase_id: Id;
  category_id: Id;
  item_name: string;
  qty: number;
  unit_price: number;
  total: number;
  notes: string | null;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type AttendanceRecord = {
  id: Id;
  employee_id: Id;
  attendance_date: string;
  status: AttendanceStatus;
  notes: string | null;
  created_by: Id | null;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type OvertimeRecord = {
  id: Id;
  employee_id: Id;
  overtime_date: string;
  duration_hours: number;
  amount: number;
  notes: string | null;
  created_by: Id | null;
  created_at: Timestamp;
  updated_at: Timestamp;
};

export type WeeklyPayroll = {
  id: Id;
  period_start: string;
  period_end: string;
  status: PayrollStatus;
  notes: string | null;
  paid_at: Timestamp | null;
  created_by: Id | null;
  created_at: Timestamp;
  updated_at: Timestamp;
};
