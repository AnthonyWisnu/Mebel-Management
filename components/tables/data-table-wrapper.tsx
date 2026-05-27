import type { ReactNode } from "react";

type DataTableWrapperProps = {
  children: ReactNode;
};

export function DataTableWrapper({ children }: DataTableWrapperProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-[--surface] shadow-[var(--shadow-sm)]">
      {children}
    </div>
  );
}
