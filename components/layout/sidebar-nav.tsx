"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  mainNavigation,
  secondaryNavigation,
  type NavigationItem,
} from "@/lib/constants/navigation";
import { can } from "@/lib/permissions/permissions";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/app";

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

type SidebarNavProps = {
  role: UserRole;
};

type NavigationGroup = {
  items: NavigationItem[];
  label: string;
};

function filterByRole(items: NavigationItem[], role: UserRole) {
  return items.filter((item) => !item.permission || can(role, item.permission));
}

export function SidebarNav({ role }: SidebarNavProps) {
  const pathname = usePathname();
  const secondaryItems = filterByRole(secondaryNavigation, role);
  const groups = getNavigationGroups(role);

  return (
    <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
      {groups.map((group, index) => <NavGroup group={group} key={group.label} pathname={pathname} top={index > 0} />)}
      {secondaryItems.length ? <div className="my-2 border-t border-white/10" /> : null}
      {secondaryItems.map((item) => <NavItem item={item} key={item.href} pathname={pathname} />)}
    </nav>
  );
}

function getNavigationGroups(role: UserRole): NavigationGroup[] {
  const items = filterByRole(mainNavigation, role);
  const pick = (labels: string[]) => items.filter((item) => labels.includes(item.label));

  return [
    { label: "Utama", items: pick(["Dashboard"]) },
    { label: "Transaksi", items: pick(["Pesanan Penjualan", "Pembayaran", "Piutang", "Pembelian"]) },
    { label: "SDM", items: pick(["Absensi", "Lembur", "Gaji Mingguan"]) },
    { label: "Lainnya", items: pick(["Laporan"]) },
  ].filter((group) => group.items.length > 0);
}

function NavGroup({ group, pathname, top }: { group: NavigationGroup; pathname: string; top: boolean }) {
  return (
    <div>
      <p className={cn("px-3 mb-1 text-[10px] font-semibold uppercase tracking-widest text-white/40", top && "mt-4")}>
        {group.label}
      </p>
      <div className="space-y-1">
        {group.items.map((item) => <NavItem item={item} key={item.href} pathname={pathname} />)}
      </div>
    </div>
  );
}

function NavItem({ item, pathname }: { item: NavigationItem; pathname: string }) {
  const Icon = item.icon;

  return (
    <Link
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/70 transition-colors duration-150 hover:bg-white/10 hover:text-white",
        isActivePath(pathname, item.href) && "bg-white/20 font-semibold text-white"
      )}
      href={item.href}
    >
      <Icon size={18} aria-hidden="true" />
      <span>{item.label}</span>
    </Link>
  );
}
