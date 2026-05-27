import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type MetricCardProps = {
  icon: LucideIcon;
  label: string;
  tone?: "cash-in" | "cash-out" | "profit" | "receivable";
  value: string;
};

const toneClass = {
  "cash-in": "border-l-[--success]",
  "cash-out": "border-l-[--danger]",
  profit: "border-l-[--primary]",
  receivable: "border-l-[--accent]",
};

export function MetricCard({ icon: Icon, label, tone = "profit", value }: MetricCardProps) {
  return (
    <section className={cn("rounded-xl border border-l-4 bg-[--surface] p-6 shadow-[var(--shadow-sm)]", toneClass[tone])}>
      <Icon className="mb-4 size-5 text-[--text-muted]" aria-hidden="true" />
      <p className="text-xs font-semibold uppercase tracking-wider text-[--text-secondary]">
        {label}
      </p>
      <p className="mt-2 font-mono text-2xl font-bold text-[--text-primary]">{value}</p>
    </section>
  );
}
