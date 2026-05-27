"use client";

import { ErrorState } from "@/components/common/error-state";
import { PageContainer } from "@/components/layout/page-container";

export default function PayrollError() {
  return (
    <PageContainer>
      <ErrorState message="Gaji mingguan gagal dimuat." />
    </PageContainer>
  );
}
