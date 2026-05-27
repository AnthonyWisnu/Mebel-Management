import type { ReactNode } from "react";

type PageHeaderProps = {
  action?: ReactNode;
  description?: string;
  title: string;
};

export function PageHeader({ action, description, title }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[--text-secondary]">
          Mebel Management
        </p>
        <h2 className="mt-1 text-2xl font-bold text-[--text-primary]">{title}</h2>
        {description ? (
          <p className="mt-1 text-sm text-[--text-secondary]">{description}</p>
        ) : null}
      </div>
      {action ? <div className="flex items-center gap-2">{action}</div> : null}
    </div>
  );
}
