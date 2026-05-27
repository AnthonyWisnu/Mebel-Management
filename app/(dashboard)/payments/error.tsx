"use client";

import { ErrorState } from "@/components/common/error-state";
import { PageContainer } from "@/components/layout/page-container";

export default function PaymentsError() {
  return (
    <PageContainer>
      <ErrorState message="Pembayaran gagal dimuat." />
    </PageContainer>
  );
}
