import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil } from "lucide-react";

import { BackButton } from "@/components/common/back-button";
import { MetricCard } from "@/components/common/metric-card";
import { PageHeader } from "@/components/common/page-header";
import { FilePreviewLink } from "@/components/forms/file-preview-link";
import { PageContainer } from "@/components/layout/page-container";
import { PurchaseItemsTable } from "@/components/purchases/purchase-items-table";
import { DateCell } from "@/components/tables/date-cell";
import { Button } from "@/components/ui/button";
import { formatRupiah } from "@/lib/formatters/currency";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { deletePurchase } from "@/server/actions/purchases";
import { getPurchaseDetail } from "@/server/queries/purchases";
import { Package } from "lucide-react";

type PurchaseDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PurchaseDetailPage({ params }: PurchaseDetailPageProps) {
  const profile = await requireProfile();
  if (!can(profile.role, "view_purchases")) notFound();

  const { id } = await params;
  const detail = await getPurchaseDetail(id);
  const canManage = can(profile.role, "manage_purchases");

  if (!detail) notFound();

  return (
    <PageContainer>
      <PageHeader
        action={
          <>
            <BackButton href="/purchases" />
            {canManage ? (
              <>
                <Button asChild size="sm" variant="outline"><Link href={`/purchases/${id}/edit`}><Pencil className="size-4" aria-hidden="true" />Edit</Link></Button>
                <form action={deletePurchase}>
                  <input name="id" type="hidden" value={id} />
                  <Button size="sm" type="submit" variant="destructive">Hapus</Button>
                </form>
              </>
            ) : null}
          </>
        }
        description={`Tanggal pembelian: ${detail.purchase.purchase_date}`}
        title={detail.purchase.purchase_number}
      />
      <div className="mb-4 text-sm text-[--text-secondary]">
        Tanggal: <DateCell value={detail.purchase.purchase_date} />
        <span className="ml-3 inline-flex"><FilePreviewLink label="Nota" url={detail.receiptUrl} /></span>
      </div>
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <MetricCard icon={Package} label="Total pembelian" tone="cash-out" value={formatRupiah(detail.total)} />
      </div>
      <section>
        <h3 className="mb-3 text-base font-semibold text-[--text-primary]">Item Pembelian</h3>
        <PurchaseItemsTable items={detail.items} />
      </section>
    </PageContainer>
  );
}
