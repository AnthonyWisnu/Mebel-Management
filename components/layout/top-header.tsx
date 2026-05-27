"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

import { mainNavigation, secondaryNavigation } from "@/lib/constants/navigation";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/app";

import { MobileSidebar } from "./mobile-sidebar";

type TopHeaderProps = {
  action?: ReactNode;
  role: UserRole;
  title: string;
};

export function TopHeader({ action, role, title }: TopHeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const navItem = [...mainNavigation, ...secondaryNavigation].find((item) => {
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  });
  const pageTitle = navItem?.label ?? title;

  useEffect(() => {
    function updateScrollState() {
      setIsScrolled(window.scrollY > 0);
    }

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-[--background] px-4 transition-all duration-200 lg:px-6",
        isScrolled ? "border-[--border] shadow-sm" : "border-transparent"
      )}
    >
      <div className="flex items-center gap-3">
        <MobileSidebar role={role} />
        <h1 className="text-xl font-bold text-[--text-primary]">{pageTitle}</h1>
      </div>
      {action}
    </header>
  );
}
