import { AlertCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

type ErrorStateProps = {
  message?: string;
  onRetry?: () => void;
};

export function ErrorState({ message = "Terjadi kesalahan. Coba lagi.", onRetry }: ErrorStateProps) {
  return (
    <section className="rounded-xl border border-border bg-[--surface] p-6 text-center shadow-[var(--shadow-sm)]">
      <AlertCircle className="mx-auto mb-3 size-8 text-[--danger]" aria-hidden="true" />
      <p className="text-sm text-[--text-secondary]">{message}</p>
      {onRetry ? (
        <Button className="mt-4" onClick={onRetry} type="button" variant="outline">
          Coba Lagi
        </Button>
      ) : null}
    </section>
  );
}
