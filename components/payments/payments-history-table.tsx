import { ReceiptText } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { FilePreviewLink } from "@/components/forms/file-preview-link";
import { CurrencyCell } from "@/components/tables/currency-cell";
import { DateCell } from "@/components/tables/date-cell";
import { DataTableWrapper } from "@/components/tables/data-table-wrapper";
import type { PaymentMethod } from "@/types/status";

type PaymentHistoryRow = {
  amount: number;
  id: string;
  notes: string | null;
  payment_date: string;
  payment_method: PaymentMethod;
  proof_url?: string | null;
};

export function PaymentsHistoryTable({ rows }: { rows: PaymentHistoryRow[] }) {
  if (rows.length === 0) {
    return <EmptyState icon={ReceiptText} title="Belum ada pembayaran" />;
  }

  return (
    <DataTableWrapper>
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr><th className="px-4 py-3 text-left">Tanggal</th><th className="px-4 py-3 text-left">Metode</th><th className="px-4 py-3 text-right">Nominal</th><th className="px-4 py-3 text-left">Catatan</th><th className="px-4 py-3 text-right">Bukti</th></tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-t border-border bg-white" key={row.id}>
              <td className="px-4 py-3.5"><DateCell value={row.payment_date} /></td>
              <td className="px-4 py-3.5">{row.payment_method}</td>
              <td className="px-4 py-3.5"><CurrencyCell value={Number(row.amount)} /></td>
              <td className="px-4 py-3.5">{row.notes ?? "-"}</td>
              <td className="px-4 py-3.5 text-right"><FilePreviewLink url={row.proof_url ?? null} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </DataTableWrapper>
  );
}
