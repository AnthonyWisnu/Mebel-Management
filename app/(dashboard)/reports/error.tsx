"use client";

import { ErrorState } from "@/components/common/error-state";
import { PageContainer } from "@/components/layout/page-container";

export default function ReportsError() {
  return (
    <PageContainer>
      <ErrorState message="Laporan gagal dimuat." />
    </PageContainer>
  );
}
