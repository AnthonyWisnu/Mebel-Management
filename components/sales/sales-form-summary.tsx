"use client";

import { formatRupiah } from "@/lib/formatters/currency";

type SalesFormSummaryProps = {
  initialPayment: number;
  profit: number;
  totalOrderCost: number;
  totalSales: number;
};

function SummaryRow({
  className = "",
  label,
  value,
}: {
  className?: string;
  label: string;
  value: number;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-[--text-secondary]">{label}</span>
      <span className={`font-mono text-sm font-semibold ${className}`}>
        {formatRupiah(value)}
      </span>
    </div>
  );
}

export function SalesFormSummary({
  initialPayment,
  profit,
  totalOrderCost,
  totalSales,
}: SalesFormSummaryProps) {
  const remainingReceivable = Math.max(totalSales - initialPayment, 0);

  return (
    <section className="rounded-xl border border-border bg-[--surface] p-5">
      <h3 className="mb-4 text-base font-semibold text-[--text-primary]">
        Ringkasan Pesanan
      </h3>
      <div className="space-y-3">
        <SummaryRow label="Total Jual" value={totalSales} />
        <SummaryRow label="Total Biaya" value={totalOrderCost} />
        <SummaryRow
          className={profit >= 0 ? "text-[--success]" : "text-[--danger]"}
          label="Laba Bersih"
          value={profit}
        />
        <div className="border-t border-border pt-3">
          <SummaryRow label="Dibayar Sekarang" value={initialPayment} />
        </div>
        <SummaryRow
          className={remainingReceivable > 0 ? "text-[--danger]" : "text-[--success]"}
          label="Sisa Piutang"
          value={remainingReceivable}
        />
      </div>
    </section>
  );
}
