import type { ReactNode } from "react";

import { IdleLogoutBoundary } from "@/components/auth/idle-logout-boundary";
import { ToastProvider } from "@/components/common/toast-provider";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireProfile } from "@/lib/supabase/auth";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default async function DashboardLayout({ children }: DashboardLayoutProps) {
  const profile = await requireProfile();

  return (
    <>
      <IdleLogoutBoundary />
      <ToastProvider>
        <DashboardShell role={profile.role}>{children}</DashboardShell>
      </ToastProvider>
    </>
  );
}
