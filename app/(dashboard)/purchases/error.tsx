"use client";

import { ErrorState } from "@/components/common/error-state";
import { PageContainer } from "@/components/layout/page-container";

export default function PurchasesError() {
  return (
    <PageContainer>
      <ErrorState message="Pembelian gagal dimuat." />
    </PageContainer>
  );
}
