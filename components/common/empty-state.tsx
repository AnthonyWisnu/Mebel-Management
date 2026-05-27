import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type EmptyStateProps = {
  actionLabel?: string;
  icon: LucideIcon;
  onAction?: () => void;
  title: string;
};

export function EmptyState({ actionLabel, icon: Icon, onAction, title }: EmptyStateProps) {
  return (
    <div className="flex min-h-56 flex-col items-center justify-center px-6 py-10 text-center">
      <Icon className="mb-4 size-10 text-[--text-muted]" aria-hidden="true" />
      <p className="text-sm font-semibold text-[--text-primary]">{title}</p>
      <p className="mt-1 text-sm text-[--text-muted]">Mulai dengan menambahkan data pertama.</p>
      {actionLabel ? (
        <Button className="mt-4" onClick={onAction} type="button">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
