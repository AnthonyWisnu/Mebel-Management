import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

type BackButtonProps = {
  href: string;
  label?: string;
};

export function BackButton({ href, label = "Kembali" }: BackButtonProps) {
  return (
    <Button asChild size="sm" variant="outline">
      <Link href={href}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        {label}
      </Link>
    </Button>
  );
}
