import { Image as ImageIcon, ReceiptText } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { CurrencyCell } from "@/components/tables/currency-cell";
import { DateCell } from "@/components/tables/date-cell";
import { DataTableWrapper } from "@/components/tables/data-table-wrapper";
import type { PaymentMethod } from "@/types/status";

type PaymentTableRow = {
  amount: number;
  customer_name: string;
  id: string;
  notes: string | null;
  order_number: string;
  payment_date: string;
  payment_method: PaymentMethod;
  proof_url?: string | null;
};

export function PaymentsTable({ rows }: { rows: PaymentTableRow[] }) {
  if (rows.length === 0) {
    return <EmptyState icon={ReceiptText} title="Belum ada pembayaran" />;
  }

  return (
    <DataTableWrapper>
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr><th className="px-4 py-3 text-left">Tanggal</th><th className="px-4 py-3 text-left">No Pesanan</th><th className="px-4 py-3 text-left">Pelanggan</th><th className="px-4 py-3 text-right">Nominal</th><th className="px-4 py-3 text-left">Metode Bayar</th><th className="px-4 py-3 text-left">Catatan</th><th className="px-4 py-3 text-right">Bukti</th></tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-t border-border bg-white" key={row.id}>
              <td className="px-4 py-3.5"><DateCell value={row.payment_date} /></td>
              <td className="px-4 py-3.5 font-medium">{row.order_number}</td>
              <td className="px-4 py-3.5">{row.customer_name}</td>
              <td className="px-4 py-3.5"><CurrencyCell value={Number(row.amount)} /></td>
              <td className="px-4 py-3.5">{row.payment_method}</td>
              <td className="px-4 py-3.5 text-[--text-secondary]">{row.notes ?? "-"}</td>
              <td className="px-4 py-3.5 text-right">
                {row.proof_url ? (
                  <Button asChild size="icon" variant="outline">
                    <a href={row.proof_url} rel="noreferrer" target="_blank" title="Lihat bukti">
                      <ImageIcon className="size-4" aria-hidden="true" />
                    </a>
                  </Button>
                ) : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </DataTableWrapper>
  );
}
