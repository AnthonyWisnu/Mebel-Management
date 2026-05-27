import Link from "next/link";
import { Package } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { CurrencyCell } from "@/components/tables/currency-cell";
import { DateCell } from "@/components/tables/date-cell";
import { DataTableWrapper } from "@/components/tables/data-table-wrapper";
import type { PaymentMethod } from "@/types/status";

type PurchaseTableRow = {
  id: string;
  payment_method: PaymentMethod;
  purchase_date: string;
  purchase_number: string;
  supplier_name: string;
  total: number;
};

export function PurchasesTable({ rows }: { rows: PurchaseTableRow[] }) {
  if (rows.length === 0) {
    return <EmptyState icon={Package} title="Belum ada pembelian" />;
  }

  return (
    <DataTableWrapper>
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr><th className="px-4 py-3 text-left">No Pembelian</th><th className="px-4 py-3 text-left">Tanggal</th><th className="px-4 py-3 text-left">Supplier</th><th className="px-4 py-3 text-left">Metode</th><th className="px-4 py-3 text-right">Total</th><th className="px-4 py-3 text-right">Aksi</th></tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-t border-border bg-white" key={row.id}>
              <td className="px-4 py-3.5 font-medium">{row.purchase_number}</td>
              <td className="px-4 py-3.5"><DateCell value={row.purchase_date} /></td>
              <td className="px-4 py-3.5">{row.supplier_name}</td>
              <td className="px-4 py-3.5">{row.payment_method}</td>
              <td className="px-4 py-3.5"><CurrencyCell value={row.total} /></td>
              <td className="px-4 py-3.5 text-right">
                <Button asChild size="sm" variant="outline"><Link href={`/purchases/${row.id}`}>Detail</Link></Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </DataTableWrapper>
  );
}
