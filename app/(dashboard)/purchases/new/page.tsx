import { notFound } from "next/navigation";

import { BackButton } from "@/components/common/back-button";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { PurchaseForm } from "@/components/purchases/purchase-form";
import { can } from "@/lib/permissions/permissions";
import { requireProfile } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";
import { todayInputDate } from "@/lib/transactions/numbers";
import { generateOrderNumber } from "@/lib/utils/generate-order-number";
import { createPurchase } from "@/server/actions/purchases";
import { getPurchaseFormOptions } from "@/server/queries/purchases";

export default async function NewPurchasePage() {
  const profile = await requireProfile();
  if (!can(profile.role, "manage_purchases")) notFound();

  const supabase = await createClient();
  const options = await getPurchaseFormOptions();
  const defaultPurchaseNumber = await generateOrderNumber(supabase, "purchase");

  return (
    <PageContainer>
      <PageHeader
        action={<BackButton href="/purchases" />}
        description="Isi header pembelian dan detail item per kategori."
        title="Tambah Pembelian"
      />
      <PurchaseForm
        action={createPurchase}
        categories={options.categories}
        defaultPurchaseDate={todayInputDate()}
        defaultPurchaseNumber={defaultPurchaseNumber}
        suppliers={options.suppliers}
      />
    </PageContainer>
  );
}
