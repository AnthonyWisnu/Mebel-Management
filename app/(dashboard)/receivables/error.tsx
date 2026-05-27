"use client";

import { ErrorState } from "@/components/common/error-state";
import { PageContainer } from "@/components/layout/page-container";

export default function ReceivablesError() {
  return (
    <PageContainer>
      <ErrorState message="Piutang gagal dimuat." />
    </PageContainer>
  );
}
