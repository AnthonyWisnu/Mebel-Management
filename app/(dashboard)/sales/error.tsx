"use client";

import { ErrorState } from "@/components/common/error-state";
import { PageContainer } from "@/components/layout/page-container";

export default function SalesError() {
  return (
    <PageContainer>
      <ErrorState message="Pesanan penjualan gagal dimuat." />
    </PageContainer>
  );
}
