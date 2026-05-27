"use client";

import { useState, useTransition } from "react";
import { Check, ChevronDown } from "lucide-react";

import { statusBadgeClassName } from "@/components/common/status-badge";
import { useToast } from "@/components/common/toast-provider";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ORDER_STATUSES } from "@/lib/constants/statuses";
import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/types/status";

type SalesStatusDropdownProps = {
  action: (id: string, status: OrderStatus) => Promise<{ error?: string; success: boolean }>;
  saleId: string;
  status: OrderStatus;
};

export function SalesStatusDropdown({
  action,
  saleId,
  status,
}: SalesStatusDropdownProps) {
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>(status);
  const [isPending, startTransition] = useTransition();
  const { showToast } = useToast();

  function updateStatus(nextStatus: OrderStatus) {
    if (nextStatus === currentStatus || isPending) return;

    startTransition(async () => {
      const result = await action(saleId, nextStatus);

      if (result.success) {
        setCurrentStatus(nextStatus);
        showToast("Status pesanan diperbarui.", "success");
        return;
      }

      showToast(result.error ?? "Gagal memperbarui status pesanan.", "error");
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="outline-none" disabled={isPending}>
        <Badge className={cn(statusBadgeClassName(currentStatus), "h-8 cursor-pointer gap-1.5")}>
          {currentStatus}
          <ChevronDown className="size-3.5" aria-hidden="true" />
        </Badge>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {ORDER_STATUSES.map((item) => (
          <DropdownMenuItem
            disabled={item === currentStatus || isPending}
            key={item}
            onSelect={() => updateStatus(item)}
          >
            <span className="flex size-4 items-center justify-center">
              {item === currentStatus ? <Check className="size-4" aria-hidden="true" /> : null}
            </span>
            {item}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
