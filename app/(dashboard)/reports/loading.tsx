import { TableSkeleton } from "@/components/common/loading-skeleton";
import { PageContainer } from "@/components/layout/page-container";

export default function ReportsLoading() {
  return (
    <PageContainer>
      <TableSkeleton rows={5} />
    </PageContainer>
  );
}
