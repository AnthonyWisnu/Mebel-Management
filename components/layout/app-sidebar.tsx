import { Armchair } from "lucide-react";

import type { UserRole } from "@/types/app";
import { SidebarNav } from "./sidebar-nav";

type AppSidebarProps = {
  role: UserRole;
};

export function AppSidebar({ role }: AppSidebarProps) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col bg-primary text-white lg:flex">
      <div className="flex h-16 items-center gap-3 border-b border-white/10 px-5">
        <div className="flex size-9 items-center justify-center rounded-lg bg-white/10">
          <Armchair className="size-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-sm font-bold leading-5">Mebel Management</p>
          <p className="text-xs text-white/65">Operasional Usaha</p>
        </div>
      </div>
      <SidebarNav role={role} />
    </aside>
  );
}
