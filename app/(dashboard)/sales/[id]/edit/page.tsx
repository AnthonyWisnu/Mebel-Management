import { notFound } from "next/navigation";

import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { SalesForm } from "@/components/sales/sales-form";
import type { SalesFormItem } from "@/components/sales/types";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { updateSale } from "@/server/actions/sales";
import { getSaleDetail, getSalesFormOptions } from "@/server/queries/sales";

type EditSalePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditSalePage({ params }: EditSalePageProps) {
  const profile = await requireProfile();
  if (!can(profile.role, "manage_sales")) notFound();

  const { id } = await params;
  const [detail, options] = await Promise.all([getSaleDetail(id), getSalesFormOptions()]);

  if (!detail) notFound();

  const action = updateSale.bind(null, id);
  const items: SalesFormItem[] = detail.items.map((item) => ({
    custom_description: item.custom_description ?? "",
    product_id: item.product_id ?? "",
    product_name: item.product_name,
    qty: Number(item.qty),
    total_order_cost: Number(item.total_order_cost),
    unit_price: Number(item.unit_price),
  }));

  return (
    <PageContainer>
      <PageHeader description="Perbarui header dan item pesanan." title="Edit Pesanan" />
      <SalesForm
        action={action}
        customers={options.customers}
        initialValue={{
          customer_id: detail.sale.customer_id,
          items,
          notes: detail.sale.notes,
          order_number: detail.sale.order_number,
          order_status: detail.sale.order_status,
          sale_date: detail.sale.sale_date,
        }}
        products={options.products}
        submitLabel="Simpan Perubahan"
      />
    </PageContainer>
  );
}
