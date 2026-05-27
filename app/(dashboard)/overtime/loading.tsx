import { TableSkeleton } from "@/components/common/loading-skeleton";
import { PageContainer } from "@/components/layout/page-container";

export default function OvertimeLoading() {
  return (
    <PageContainer>
      <TableSkeleton rows={6} />
    </PageContainer>
  );
}
