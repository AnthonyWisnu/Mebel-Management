import {
  Banknote,
  ClipboardList,
  CreditCard,
  Package,
  Percent,
  ReceiptText,
  WalletCards,
} from "lucide-react";

import { DashboardSection } from "@/components/dashboard/dashboard-section";
import { LimitedDashboard } from "@/components/dashboard/limited-dashboard";
import { MetricCard } from "@/components/common/metric-card";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { ReceivablesTable } from "@/components/payments/receivables-table";
import { SalesTable } from "@/components/sales/sales-table";
import { formatRupiah } from "@/lib/formatters/currency";
import { can } from "@/lib/permissions/permissions";
import { getCurrentProfile } from "@/lib/supabase/auth";
import { USER_ROLE_LABELS } from "@/lib/constants/roles";
import { getDashboardData } from "@/server/queries/dashboard";

export default async function DashboardPage() {
  const profile = await getCurrentProfile();
  const role = profile ? USER_ROLE_LABELS[profile.role] : "-";
  const canViewFinancialDashboard = profile ? can(profile.role, "view_financial_reports") : false;

  if (!canViewFinancialDashboard) {
    return (
      <PageContainer>
        <PageHeader description={`Role aktif: ${role}`} title="Ringkasan Operasional" />
        <LimitedDashboard />
      </PageContainer>
    );
  }

  const data = await getDashboardData();

  return (
    <PageContainer>
      <PageHeader description={`Role aktif: ${role}`} title="Ringkasan Operasional" />
      <DashboardSection
        description="Laba dihitung dari total penjualan dikurangi total biaya pesanan."
        title="Laba Pesanan Bulan Ini"
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard icon={CreditCard} label="Total penjualan" value={formatRupiah(data.profit.totalSales)} />
          <MetricCard icon={ReceiptText} label="Total biaya pesanan" tone="cash-out" value={formatRupiah(data.profit.totalOrderCost)} />
          <MetricCard icon={Percent} label="Laba bersih pesanan" value={formatRupiah(data.profit.totalProfit)} />
          <MetricCard icon={Percent} label="Margin laba" value={`${data.profit.margin.toFixed(2)}%`} />
          <MetricCard icon={ClipboardList} label="Jumlah pesanan" value={String(data.profit.orderCount)} />
          <MetricCard icon={WalletCards} label="Pesanan belum lunas" tone="receivable" value={String(data.profit.pendingReceivableCount)} />
          <MetricCard icon={WalletCards} label="Total piutang" tone="receivable" value={formatRupiah(data.profit.totalReceivable)} />
        </div>
      </DashboardSection>
      <DashboardSection
        description="Arus kas terpisah dari laba pesanan dan memakai kas masuk/keluar nyata."
        title="Arus Kas Bulan Ini"
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <MetricCard icon={Banknote} label="Kas masuk" tone="cash-in" value={formatRupiah(data.cash.cashIn)} />
          <MetricCard icon={Package} label="Kas keluar" tone="cash-out" value={formatRupiah(data.cash.cashOut)} />
          <MetricCard icon={Percent} label="Selisih kas" value={formatRupiah(data.cash.cashDifference)} />
          <MetricCard icon={Package} label="Pembelian bulan ini" tone="cash-out" value={formatRupiah(data.cash.purchases)} />
          <MetricCard icon={Banknote} label="Gaji minggu ini" tone="cash-out" value={formatRupiah(data.cash.weeklyPayroll)} />
          <MetricCard icon={CreditCard} label="Pembayaran pelanggan" tone="cash-in" value={formatRupiah(data.cash.customerPayments)} />
        </div>
      </DashboardSection>
      <DashboardSection title="Pesanan Terbaru">
        <SalesTable rows={data.recentSales} />
      </DashboardSection>
      <DashboardSection title="Piutang Menunggu">
        <ReceivablesTable rows={data.recentReceivables} />
      </DashboardSection>
    </PageContainer>
  );
}
