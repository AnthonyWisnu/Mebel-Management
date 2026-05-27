import Link from "next/link";
import { ChevronRight } from "lucide-react";

type BreadcrumbItem = {
  href?: string;
  label: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
};

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-1 flex items-center gap-1 text-xs text-[--text-muted]">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <span className="flex items-center gap-1" key={`${item.label}-${index}`}>
            {item.href && !isLast ? (
              <Link className="hover:text-[--text-secondary]" href={item.href}>
                {item.label}
              </Link>
            ) : (
              <span>{item.label}</span>
            )}
            {!isLast ? <ChevronRight className="size-3" aria-hidden="true" /> : null}
          </span>
        );
      })}
    </nav>
  );
}
