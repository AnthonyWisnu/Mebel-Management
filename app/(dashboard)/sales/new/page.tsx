import { BackButton } from "@/components/common/back-button";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { SalesForm } from "@/components/sales/sales-form";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";
import { todayInputDate } from "@/lib/transactions/numbers";
import { generateOrderNumber } from "@/lib/utils/generate-order-number";
import { createSale } from "@/server/actions/sales";
import { getSalesFormOptions } from "@/server/queries/sales";
import { notFound } from "next/navigation";

export default async function NewSalePage() {
  const profile = await requireProfile();
  if (!can(profile.role, "manage_sales")) notFound();

  const supabase = await createClient();
  const { customers, products } = await getSalesFormOptions();
  const defaultOrderNumber = await generateOrderNumber(supabase, "sale");

  return (
    <PageContainer>
      <PageHeader
        action={<BackButton href="/sales" />}
        description="Isi header pesanan dan beberapa item dalam satu transaksi."
        title="Tambah Pesanan"
      />
      <SalesForm
        action={createSale}
        customers={customers}
        defaultOrderNumber={defaultOrderNumber}
        defaultSaleDate={todayInputDate()}
        products={products}
      />
    </PageContainer>
  );
}
