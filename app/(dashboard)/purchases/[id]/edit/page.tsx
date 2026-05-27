import { notFound } from "next/navigation";

import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PurchaseForm } from "@/components/purchases/purchase-form";
import type { PurchaseFormItem } from "@/components/purchases/types";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { updatePurchase } from "@/server/actions/purchases";
import { getPurchaseDetail, getPurchaseFormOptions } from "@/server/queries/purchases";

type EditPurchasePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPurchasePage({ params }: EditPurchasePageProps) {
  const profile = await requireProfile();
  if (!can(profile.role, "manage_purchases")) notFound();

  const { id } = await params;
  const [detail, options] = await Promise.all([getPurchaseDetail(id), getPurchaseFormOptions()]);

  if (!detail) notFound();

  const items: PurchaseFormItem[] = detail.items.map((item) => ({
    category_id: item.category_id,
    item_name: item.item_name,
    notes: item.notes ?? "",
    qty: Number(item.qty),
    unit_price: Number(item.unit_price),
  }));

  return (
    <PageContainer>
      <PageHeader description="Perbarui header dan item pembelian." title="Edit Pembelian" />
      <PurchaseForm
        action={updatePurchase.bind(null, id)}
        categories={options.categories}
        initialValue={{
          items,
          notes: detail.purchase.notes,
          payment_method: detail.purchase.payment_method,
          purchase_date: detail.purchase.purchase_date,
          purchase_number: detail.purchase.purchase_number,
          supplier_id: detail.purchase.supplier_id,
        }}
        submitLabel="Simpan Perubahan"
        suppliers={options.suppliers}
      />
    </PageContainer>
  );
}
