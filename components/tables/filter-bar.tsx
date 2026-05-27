"use client";

import { Search } from "lucide-react";
import type { ReactNode } from "react";

import { Input } from "@/components/ui/input";

type FilterBarProps = {
  actions?: ReactNode;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
};

export function FilterBar({ actions, onSearchChange, searchPlaceholder }: FilterBarProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <div className="relative min-w-60 flex-1 sm:max-w-xs">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[--text-muted]" />
        <Input
          className="pl-9"
          onChange={(event) => onSearchChange?.(event.target.value)}
          placeholder={searchPlaceholder ?? "Cari data..."}
        />
      </div>
      {actions ? <div className="flex items-center gap-2 sm:ml-auto">{actions}</div> : null}
    </div>
  );
}
