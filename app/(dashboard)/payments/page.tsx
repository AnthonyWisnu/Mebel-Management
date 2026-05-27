import { notFound } from "next/navigation";

import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PaymentFilterForm } from "@/components/payments/payment-filter-form";
import { PaymentsTable } from "@/components/payments/payments-table";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { getPaymentFilterCustomers, getPaymentsList } from "@/server/queries/payments";

type PaymentsPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

function getParam(params: Awaited<PaymentsPageProps["searchParams"]>, key: string) {
  const value = params[key];
  return Array.isArray(value) ? value[0] : value;
}

export default async function PaymentsPage({ searchParams }: PaymentsPageProps) {
  const profile = await requireProfile();

  if (!can(profile.role, "view_payments")) {
    notFound();
  }

  const params = await searchParams;
  const startDate = getParam(params, "startDate") || undefined;
  const endDate = getParam(params, "endDate") || undefined;
  const customerId = getParam(params, "customerId") || undefined;
  const safeEndDate = startDate && endDate && endDate < startDate ? startDate : endDate;
  const [rows, customers] = await Promise.all([
    getPaymentsList({ customerId, endDate: safeEndDate, startDate }),
    getPaymentFilterCustomers(),
  ]);

  return (
    <PageContainer>
      <PageHeader
        description="Riwayat pembayaran pelanggan dari semua pesanan."
        title="Riwayat Pembayaran"
      />
      <PaymentFilterForm
        customers={customers}
        defaultCustomerId={customerId}
        defaultEndDate={safeEndDate}
        defaultStartDate={startDate}
      />
      <PaymentsTable rows={rows} />
    </PageContainer>
  );
}
