import { endOfMonth, format, startOfMonth } from "date-fns";
import type { ReactNode } from "react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export const months = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export function ModeButton(props: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      className={cn(
        "h-9 rounded-md px-3 text-sm font-medium text-[--text-secondary] transition-colors",
        props.active && "bg-white text-[--text-primary] shadow-sm"
      )}
      onClick={props.onClick}
      type="button"
    >
      {props.children}
    </button>
  );
}

export function Field({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div>
      <Label className="mb-1 text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

export function defaultDate(year: number, month: number, day: number) {
  return format(new Date(year, month - 1, day), "yyyy-MM-dd");
}

export function getMonthRange(year: number, month: number) {
  const date = new Date(year, month - 1, 1);

  return {
    endDate: format(endOfMonth(date), "yyyy-MM-dd"),
    startDate: format(startOfMonth(date), "yyyy-MM-dd"),
  };
}
