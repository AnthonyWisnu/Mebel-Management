"use client";

import type { UseFormRegisterReturn } from "react-hook-form";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { PAYMENT_METHODS } from "@/lib/constants/payments";
type SalesPaymentFieldsProps = {
  amountField: UseFormRegisterReturn<"initial_payment_amount">;
  methodField: UseFormRegisterReturn<"initial_payment_method">;
};

export function SalesPaymentFields({ amountField, methodField }: SalesPaymentFieldsProps) {
  return (
    <section className="grid gap-4 rounded-xl border border-border bg-[--surface] p-5 md:grid-cols-2">
      <div className="space-y-1.5">
        <Label htmlFor="initial_payment_amount">Dibayar Sekarang</Label>
        <Input
          id="initial_payment_amount"
          min={0}
          step={1000}
          type="number"
          {...amountField}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="initial_payment_method">Metode Bayar</Label>
        <select
          className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm"
          id="initial_payment_method"
          {...methodField}
        >
          {PAYMENT_METHODS.map((method) => (
            <option key={method} value={method}>{method}</option>
          ))}
        </select>
      </div>
    </section>
  );
}
