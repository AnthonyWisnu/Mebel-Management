"use client";

import { Plus } from "lucide-react";
import { useMemo } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { UploadFileField } from "@/components/forms/upload-file-field";
import { calculateSalesSummary } from "@/lib/calculations/sales";
import {
  emptySalesItem,
  emptySalesItems,
  serializeSalesItems,
  type SalesFormValues,
} from "./sales-form-data";
import { SalesFormSummary } from "./sales-form-summary";
import { SalesHeaderFields } from "./sales-header-fields";
import { SalesItemTable } from "./sales-item-table";
import { SalesPaymentFields } from "./sales-payment-fields";
import type {
  SalesCustomerOption,
  SalesFormInitialValue,
  SalesProductOption,
} from "./types";

type SalesFormProps = {
  action: (formData: FormData) => Promise<void>;
  customers: SalesCustomerOption[];
  defaultOrderNumber?: string;
  defaultSaleDate?: string;
  initialValue?: SalesFormInitialValue;
  products: SalesProductOption[];
  submitLabel?: string;
};

export function SalesForm({
  action,
  customers,
  defaultOrderNumber,
  defaultSaleDate,
  initialValue,
  products,
  submitLabel = "Simpan Pesanan",
}: SalesFormProps) {
  const form = useForm<SalesFormValues>({
    defaultValues: {
      initial_payment_amount: 0,
      initial_payment_method: "Tunai",
      items: initialValue?.items?.length ? initialValue.items : [emptySalesItem],
    },
  });
  const { append, fields, remove } = useFieldArray({ control: form.control, name: "items" });
  const items = useWatch({ control: form.control, name: "items" }) ?? emptySalesItems;
  const initialPayment = useWatch({
    control: form.control,
    name: "initial_payment_amount",
  }) ?? 0;
  const summary = useMemo(() => calculateSalesSummary(items), [items]);

  return (
    <form action={action} className="space-y-6">
      <input name="items" type="hidden" value={serializeSalesItems(items)} />
      <SalesHeaderFields
        customers={customers}
        defaultOrderNumber={defaultOrderNumber}
        defaultSaleDate={defaultSaleDate}
        initialValue={initialValue}
      />
      <UploadFileField id="receipt_file" label="Upload foto nota penjualan" />
      <section className="rounded-xl border border-border bg-[--surface] p-5">
        <SalesItemTable
          fields={fields}
          items={items}
          products={products}
          register={form.register}
          remove={remove}
          setValue={form.setValue}
        />
        <Button
          className="mt-4 w-full border-dashed"
          onClick={() => append({ ...emptySalesItem })}
          type="button"
          variant="outline"
        >
          <Plus className="size-4" aria-hidden="true" /> Tambah Baris
        </Button>
      </section>
      {!initialValue ? (
        <SalesPaymentFields
          amountField={form.register("initial_payment_amount", { valueAsNumber: true })}
          methodField={form.register("initial_payment_method")}
        />
      ) : null}
      <SalesFormSummary
        initialPayment={Number(initialPayment) || 0}
        profit={summary.profit}
        totalOrderCost={summary.totalOrderCost}
        totalSales={summary.totalSales}
      />
      <Button className="min-w-32" type="submit">{submitLabel}</Button>
    </form>
  );
}
