import Link from "next/link";
import { Pencil } from "lucide-react";

import { BackButton } from "@/components/common/back-button";
import { StatusBadge } from "@/components/common/status-badge";
import { Button } from "@/components/ui/button";
import { updateSaleStatus } from "@/server/actions/sales";
import { SalesStatusDropdown } from "./sales-status-dropdown";
import type { OrderStatus } from "@/types/status";

type SalesDetailActionsProps = {
  canManageSales: boolean;
  saleId: string;
  status: OrderStatus;
};

export function SalesDetailActions({
  canManageSales,
  saleId,
  status,
}: SalesDetailActionsProps) {
  return (
    <>
      <BackButton href="/sales" />
      {canManageSales ? (
        <SalesStatusDropdown action={updateSaleStatus} saleId={saleId} status={status} />
      ) : (
        <StatusBadge status={status} />
      )}
      {canManageSales ? (
        <Button asChild size="sm" variant="outline">
          <Link href={`/sales/${saleId}/edit`}>
            <Pencil className="size-4" aria-hidden="true" />
            Edit
          </Link>
        </Button>
      ) : null}
    </>
  );
}
