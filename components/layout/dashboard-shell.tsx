import type { ReactNode } from "react";

import type { UserRole } from "@/types/app";
import { AppSidebar } from "./app-sidebar";
import { TopHeader } from "./top-header";

type DashboardShellProps = {
  children: ReactNode;
  role: UserRole;
  title?: string;
};

export function DashboardShell({ children, role, title = "Dashboard" }: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppSidebar role={role} />
      <div className="flex min-h-screen flex-col lg:pl-60">
        <TopHeader role={role} title={title} />
        {children}
      </div>
    </div>
  );
}
