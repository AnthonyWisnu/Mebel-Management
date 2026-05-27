import Link from "next/link";
import { Banknote } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { StatusBadge } from "@/components/common/status-badge";
import { Button } from "@/components/ui/button";
import { CurrencyCell } from "@/components/tables/currency-cell";
import { DataTableWrapper } from "@/components/tables/data-table-wrapper";
import { formatWeekPeriod } from "@/lib/formatters/date";
import type { PayrollStatus } from "@/types/status";

type PayrollTableRow = {
  id: string;
  period_end: string;
  period_start: string;
  status: PayrollStatus;
  total_salary: number;
};

export function PayrollsTable({ rows }: { rows: PayrollTableRow[] }) {
  if (rows.length === 0) {
    return <EmptyState icon={Banknote} title="Belum ada gaji mingguan" />;
  }

  return (
    <DataTableWrapper>
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr><th className="px-4 py-3 text-left">Periode</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-right">Total</th><th className="px-4 py-3 text-right">Aksi</th></tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-t border-border bg-white" key={row.id}>
              <td className="px-4 py-3.5 font-medium">{formatWeekPeriod(row.period_start, row.period_end)}</td>
              <td className="px-4 py-3.5"><StatusBadge status={row.status} /></td>
              <td className="px-4 py-3.5"><CurrencyCell value={Number(row.total_salary)} /></td>
              <td className="px-4 py-3.5 text-right">
                <Button asChild size="sm" variant="outline"><Link href={`/payroll/${row.id}`}>Detail</Link></Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </DataTableWrapper>
  );
}
