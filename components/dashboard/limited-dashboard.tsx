import { AlertCircle } from "lucide-react";

export function LimitedDashboard() {
  return (
    <section className="rounded-xl border border-border bg-[--surface] p-6 shadow-[var(--shadow-sm)]">
      <AlertCircle className="mb-3 size-6 text-[--warning]" aria-hidden="true" />
      <h3 className="text-base font-semibold text-[--text-primary]">Dashboard penuh hanya untuk Admin</h3>
      <p className="mt-1 text-sm text-[--text-secondary]">
        Role Staff Absensi tidak mendapat akses metrik laba, biaya pesanan, kas, payroll, dan laporan keuangan.
      </p>
    </section>
  );
}
