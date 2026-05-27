import { notFound } from "next/navigation";
import { format } from "date-fns";

import { PageHeader } from "@/components/common/page-header";
import { StatusBadge } from "@/components/common/status-badge";
import { FilePreviewLink } from "@/components/forms/file-preview-link";
import { PageContainer } from "@/components/layout/page-container";
import { PaymentForm } from "@/components/payments/payment-form";
import { PaymentSettledNotice } from "@/components/payments/payment-settled-notice";
import { PaymentsHistoryTable } from "@/components/payments/payments-history-table";
import { SalesDetailActions } from "@/components/sales/sales-detail-actions";
import { SalesItemsTable } from "@/components/sales/sales-items-table";
import { SalesSummaryCards } from "@/components/sales/sales-summary-cards";
import { DateCell } from "@/components/tables/date-cell";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { createSalesPayment } from "@/server/actions/payments";
import { getSaleDetail } from "@/server/queries/sales";

type SaleDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function SaleDetailPage({ params }: SaleDetailPageProps) {
  const profile = await requireProfile();
  if (!can(profile.role, "view_sales")) notFound();

  const { id } = await params;
  const detail = await getSaleDetail(id);
  const showProfit = can(profile.role, "view_order_profit");
  const canManageSales = can(profile.role, "manage_sales");
  const canManagePayments = can(profile.role, "manage_payments");

  if (!detail) notFound();

  const totalJual = detail.salesSummary.totalSales;
  const totalDibayar = detail.paymentSummary.totalPaid;
  const sisaPiutang = Math.max(totalJual - totalDibayar, 0);
  const sudahLunas = totalDibayar >= totalJual;

  return (
    <PageContainer>
      <PageHeader
        action={
          <SalesDetailActions
            canManageSales={canManageSales}
            saleId={id}
            status={detail.sale.order_status}
          />
        }
        description={`Tanggal pesanan: ${detail.sale.sale_date}`}
        title={detail.sale.order_number}
      />
      <div className="mb-4 text-sm text-[--text-secondary]">
        Tanggal: <DateCell value={detail.sale.sale_date} />
        <span className="ml-3 inline-flex"><StatusBadge status={detail.paymentStatus} /></span>
        <span className="ml-3 inline-flex"><FilePreviewLink label="Nota" url={detail.receiptUrl} /></span>
      </div>
      <SalesSummaryCards
        margin={Number(detail.margin.toFixed(2))}
        profit={detail.salesSummary.profit}
        remainingReceivable={detail.paymentSummary.remainingReceivable}
        showProfit={showProfit}
        totalOrderCost={detail.salesSummary.totalOrderCost}
        totalPaid={detail.paymentSummary.totalPaid}
        totalSales={detail.salesSummary.totalSales}
      />
      <section className="mt-6">
        <h3 className="mb-3 text-base font-semibold text-[--text-primary]">Item Pesanan</h3>
        <SalesItemsTable items={detail.items} showCost={showProfit} />
      </section>
      <section className="mt-6">
        <h3 className="mb-3 text-base font-semibold text-[--text-primary]">Riwayat Pembayaran</h3>
        <PaymentsHistoryTable rows={detail.payments} />
      </section>
      {canManagePayments && sudahLunas ? <PaymentSettledNotice /> : null}
      {canManagePayments && !sudahLunas ? (
        <section className="mt-6">
          <h3 className="mb-3 text-base font-semibold text-[--text-primary]">Tambah Pembayaran</h3>
          <PaymentForm
            action={createSalesPayment}
            defaultPaymentDate={format(new Date(), "yyyy-MM-dd")}
            remainingReceivable={sisaPiutang}
            saleId={id}
          />
        </section>
      ) : null}
    </PageContainer>
  );
}
