"use client";

import { Armchair, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { UserRole } from "@/types/app";
import { SidebarNav } from "./sidebar-nav";

type MobileSidebarProps = {
  role: UserRole;
};

export function MobileSidebar({ role }: MobileSidebarProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button className="lg:hidden" size="icon" variant="outline">
          <Menu className="size-5" aria-hidden="true" />
          <span className="sr-only">Buka menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-72 border-none bg-primary p-0 text-white" side="left">
        <SheetHeader className="border-b border-white/10 px-5 py-4 text-left">
          <SheetTitle className="flex items-center gap-3 text-white">
            <span className="flex size-9 items-center justify-center rounded-lg bg-white/10">
              <Armchair className="size-5" aria-hidden="true" />
            </span>
            Mebel Management
          </SheetTitle>
          <SheetDescription className="sr-only">
            Navigasi utama aplikasi Mebel Management.
          </SheetDescription>
        </SheetHeader>
        <SidebarNav role={role} />
      </SheetContent>
    </Sheet>
  );
}
