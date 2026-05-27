import Link from "next/link";
import { PackageOpen } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { StatusBadge } from "@/components/common/status-badge";
import { Button } from "@/components/ui/button";
import { DateCell } from "@/components/tables/date-cell";
import { DataTableWrapper } from "@/components/tables/data-table-wrapper";
import type { OrderStatus, PaymentStatus } from "@/types/status";

type SalesTableRow = {
  customer_name: string;
  id: string;
  order_number: string;
  order_status: OrderStatus;
  payment_status: PaymentStatus;
  sale_date: string;
};

export function SalesTable({ rows }: { rows: SalesTableRow[] }) {
  if (rows.length === 0) {
    return <EmptyState icon={PackageOpen} title="Belum ada pesanan" />;
  }

  return (
    <DataTableWrapper>
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr><th className="px-4 py-3 text-left">No Pesanan</th><th className="px-4 py-3 text-left">Tanggal</th><th className="px-4 py-3 text-left">Pelanggan</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-left">Pembayaran</th><th className="px-4 py-3 text-right">Aksi</th></tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-t border-border bg-white" key={row.id}>
              <td className="px-4 py-3.5 font-medium">{row.order_number}</td>
              <td className="px-4 py-3.5"><DateCell value={row.sale_date} /></td>
              <td className="px-4 py-3.5">{row.customer_name}</td>
              <td className="px-4 py-3.5"><StatusBadge status={row.order_status} /></td>
              <td className="px-4 py-3.5"><StatusBadge status={row.payment_status} /></td>
              <td className="px-4 py-3.5 text-right"><Button asChild size="sm" variant="outline"><Link href={`/sales/${row.id}`}>Detail</Link></Button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </DataTableWrapper>
  );
}
