"use client";

import { ErrorState } from "@/components/common/error-state";
import { PageContainer } from "@/components/layout/page-container";

export default function AttendanceError() {
  return (
    <PageContainer>
      <ErrorState message="Absensi gagal dimuat." />
    </PageContainer>
  );
}
