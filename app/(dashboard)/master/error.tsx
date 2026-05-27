"use client";

import { ErrorState } from "@/components/common/error-state";
import { PageContainer } from "@/components/layout/page-container";

export default function MasterError() {
  return (
    <PageContainer>
      <ErrorState message="Master data gagal dimuat." />
    </PageContainer>
  );
}
