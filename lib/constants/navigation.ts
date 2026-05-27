import {
  Banknote,
  CalendarCheck,
  CreditCard,
  Clock,
  Database,
  FileText,
  LayoutDashboard,
  PackageSearch,
  Settings,
  ShoppingBag,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import type { PermissionKey } from "@/types/app";

export type NavigationItem = {
  href: string;
  icon: LucideIcon;
  label: string;
  permission?: PermissionKey;
};

export const mainNavigation: NavigationItem[] = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/sales", icon: ShoppingBag, label: "Pesanan Penjualan", permission: "view_sales" },
  { href: "/payments", icon: Wallet, label: "Pembayaran", permission: "view_payments" },
  { href: "/receivables", icon: CreditCard, label: "Piutang", permission: "view_payments" },
  { href: "/purchases", icon: PackageSearch, label: "Pembelian", permission: "view_purchases" },
  { href: "/attendance", icon: CalendarCheck, label: "Absensi" },
  { href: "/overtime", icon: Clock, label: "Lembur" },
  { href: "/payroll", icon: Banknote, label: "Gaji Mingguan", permission: "manage_payroll" },
  { href: "/reports", icon: FileText, label: "Laporan", permission: "export_financial_reports" },
];

export const secondaryNavigation: NavigationItem[] = [
  { href: "/master/products", icon: Database, label: "Master Data", permission: "view_master_data" },
  { href: "/settings/users", icon: Settings, label: "Pengaturan User", permission: "manage_users" },
];
