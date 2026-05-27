import { CircleDollarSign, Percent, ReceiptText, WalletCards } from "lucide-react";

import { MetricCard } from "@/components/common/metric-card";
import { formatRupiah } from "@/lib/formatters/currency";

type SalesSummaryCardsProps = {
  margin: number;
  showProfit?: boolean;
  profit: number;
  remainingReceivable: number;
  totalOrderCost: number;
  totalPaid: number;
  totalSales: number;
};

export function SalesSummaryCards({
  margin,
  profit,
  remainingReceivable,
  showProfit = true,
  totalOrderCost,
  totalPaid,
  totalSales,
}: SalesSummaryCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <MetricCard icon={CircleDollarSign} label="Total jual" value={formatRupiah(totalSales)} />
      {showProfit ? (
        <MetricCard
          icon={ReceiptText}
          label="Biaya pesanan"
          tone="cash-out"
          value={formatRupiah(totalOrderCost)}
        />
      ) : null}
      {showProfit ? (
        <MetricCard icon={Percent} label="Laba / margin" value={`${formatRupiah(profit)} (${margin}%)`} />
      ) : null}
      <MetricCard
        icon={WalletCards}
        label="Dibayar / sisa"
        tone="receivable"
        value={`${formatRupiah(totalPaid)} / ${formatRupiah(remainingReceivable)}`}
      />
    </div>
  );
}
