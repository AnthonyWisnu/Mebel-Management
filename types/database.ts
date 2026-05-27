import type {
  AttendanceRecord,
  Customer,
  Employee,
  OvertimeRecord,
  Product,
  Profile,
  Purchase,
  PurchaseCategoryRow,
  PurchaseItem,
  Sale,
  SaleItem,
  SalePayment,
  Supplier,
  WeeklyPayroll,
} from "@/types/entities";

type DbTable<Row> = {
  Row: Row;
  Insert: Partial<Row>;
  Update: Partial<Row>;
  Relationships: [];
};

export type WeeklyPayrollItem = {
  id: string;
  payroll_id: string;
  employee_id: string;
  attendance_count: number;
  overtime_days: number;
  base_salary: number;
  overtime_amount: number;
  bonus: number;
  deduction: number;
  total_salary: number;
  created_at: string;
  updated_at: string;
};

export type Database = {
  public: {
    Tables: {
      attendance_records: DbTable<AttendanceRecord>;
      customers: DbTable<Customer>;
      employees: DbTable<Employee>;
      overtime_records: DbTable<OvertimeRecord>;
      products: DbTable<Product>;
      profiles: DbTable<Profile>;
      purchase_categories: DbTable<PurchaseCategoryRow>;
      purchase_items: DbTable<PurchaseItem>;
      purchases: DbTable<Purchase>;
      sales: DbTable<Sale>;
      sales_items: DbTable<SaleItem>;
      sales_payments: DbTable<SalePayment>;
      suppliers: DbTable<Supplier>;
      weekly_payroll_items: DbTable<WeeklyPayrollItem>;
      weekly_payrolls: DbTable<WeeklyPayroll>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
