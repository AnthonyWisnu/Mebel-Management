import Link from "next/link";
import { WalletCards } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { StatusBadge } from "@/components/common/status-badge";
import { Button } from "@/components/ui/button";
import { CurrencyCell } from "@/components/tables/currency-cell";
import { DataTableWrapper } from "@/components/tables/data-table-wrapper";
import type { PaymentStatus } from "@/types/status";

type ReceivableRow = {
  customer_name: string;
  order_number: string;
  payment_status: PaymentStatus;
  remainingReceivable: number;
  sale_id: string;
  totalPaid: number;
  totalSales: number;
};

export function ReceivablesTable({ rows }: { rows: ReceivableRow[] }) {
  if (rows.length === 0) {
    return <EmptyState icon={WalletCards} title="Tidak ada piutang aktif" />;
  }

  return (
    <DataTableWrapper>
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr><th className="px-4 py-3 text-left">Pesanan</th><th className="px-4 py-3 text-left">Pelanggan</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-right">Total</th><th className="px-4 py-3 text-right">Dibayar</th><th className="px-4 py-3 text-right">Sisa</th><th className="px-4 py-3 text-right">Aksi</th></tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-t border-border bg-white" key={row.sale_id}>
              <td className="px-4 py-3.5 font-medium">{row.order_number}</td>
              <td className="px-4 py-3.5">{row.customer_name}</td>
              <td className="px-4 py-3.5"><StatusBadge status={row.payment_status} /></td>
              <td className="px-4 py-3.5"><CurrencyCell value={row.totalSales} /></td>
              <td className="px-4 py-3.5"><CurrencyCell value={row.totalPaid} /></td>
              <td className="px-4 py-3.5"><CurrencyCell value={row.remainingReceivable} /></td>
              <td className="px-4 py-3.5 text-right">
                <Button asChild size="sm" variant="outline"><Link href={`/sales/${row.sale_id}`}>Detail</Link></Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </DataTableWrapper>
  );
}
