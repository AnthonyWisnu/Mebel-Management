import type { ReactNode } from "react";

type DashboardSectionProps = {
  children: ReactNode;
  description?: string;
  title: string;
};

export function DashboardSection({ children, description, title }: DashboardSectionProps) {
  return (
    <section className="mt-8">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-[--text-primary]">{title}</h3>
        {description ? <p className="mt-1 text-sm text-[--text-secondary]">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}
