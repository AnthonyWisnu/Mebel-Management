"use client";

import { format } from "date-fns";
import { Loader2 } from "lucide-react";
import { useRef, useState, useTransition, type FormEvent } from "react";

import { PAYMENT_METHODS } from "@/lib/constants/payments";
import { paymentFieldErrorsFromZod } from "@/lib/validations/payment-errors";
import { createSalesPaymentSchema } from "@/lib/validations/payments";
import { UploadFileField } from "@/components/forms/upload-file-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { PaymentActionResult, PaymentFieldErrors } from "@/types/payment-form";

type PaymentFormProps = {
  action: (formData: FormData) => Promise<PaymentActionResult>;
  defaultPaymentDate?: string;
  remainingReceivable: number;
  saleId: string;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs font-medium text-[--danger]">{message}</p>;
}

function payloadFromForm(formData: FormData) {
  return {
    amount: formData.get("amount"),
    notes: formData.get("notes"),
    payment_date: formData.get("payment_date"),
    payment_method: formData.get("payment_method"),
    proof_path: undefined,
    sale_id: formData.get("sale_id"),
  };
}

export function PaymentForm({
  action,
  defaultPaymentDate = format(new Date(), "yyyy-MM-dd"),
  remainingReceivable,
  saleId,
}: PaymentFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<PaymentFieldErrors>({});
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = createSalesPaymentSchema(remainingReceivable).safeParse(payloadFromForm(formData));

    if (!result.success) {
      setErrors(paymentFieldErrorsFromZod(result.error));
      return;
    }

    setErrors({});
    startTransition(async () => {
      const actionResult = await action(formData);
      if (actionResult?.fieldErrors) setErrors(actionResult.fieldErrors);
      else formRef.current?.reset();
    });
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="grid gap-4 rounded-xl border border-border bg-[--surface] p-5 md:grid-cols-2">
      <input name="sale_id" type="hidden" value={saleId} />
      <div className="space-y-1.5">
        <Label htmlFor="payment_date">Tanggal Bayar</Label>
        <Input defaultValue={defaultPaymentDate} id="payment_date" name="payment_date" type="date" />
        <FieldError message={errors.payment_date} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="amount">Nominal</Label>
        <Input id="amount" min="0" name="amount" step="1000" type="number" />
        <FieldError message={errors.amount} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="payment_method">Metode</Label>
        <select className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm" id="payment_method" name="payment_method" defaultValue="">
          <option value="">Pilih metode pembayaran</option>
          {PAYMENT_METHODS.map((method) => <option key={method} value={method}>{method}</option>)}
        </select>
        <FieldError message={errors.payment_method} />
      </div>
      <div className="space-y-1.5 md:col-span-2">
        <Label htmlFor="notes">Catatan</Label>
        <Textarea id="notes" name="notes" />
      </div>
      <div className="md:col-span-2"><UploadFileField id="proof_file" label="Upload bukti pembayaran" /></div>
      <Button className="md:w-fit" disabled={isPending} type="submit">
        {isPending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
        Simpan Pembayaran
      </Button>
    </form>
  );
}
