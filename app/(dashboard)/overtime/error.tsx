"use client";

import { ErrorState } from "@/components/common/error-state";
import { PageContainer } from "@/components/layout/page-container";

export default function OvertimeError() {
  return (
    <PageContainer>
      <ErrorState message="Lembur gagal dimuat." />
    </PageContainer>
  );
}
