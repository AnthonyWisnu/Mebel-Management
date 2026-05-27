import { CheckCircle2 } from "lucide-react";

export function PaymentSettledNotice() {
  return (
    <div className="mt-6 flex items-center gap-3 rounded-xl border border-[--success-bg] bg-[--success-bg] p-5 text-[--success]">
      <CheckCircle2 className="size-5" aria-hidden="true" />
      <p className="text-sm font-semibold">Pesanan ini sudah lunas.</p>
    </div>
  );
}
