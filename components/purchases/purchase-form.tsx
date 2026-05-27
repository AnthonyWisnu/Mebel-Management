"use client";

import { Plus } from "lucide-react";
import { useMemo } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";

import { UploadFileField } from "@/components/forms/upload-file-field";
import { Button } from "@/components/ui/button";
import { calculatePurchaseTotal } from "@/lib/calculations/purchases";
import { formatRupiah } from "@/lib/formatters/currency";
import { PurchaseHeaderFields } from "./purchase-header-fields";
import { PurchaseItemTable } from "./purchase-item-table";
import type {
  PurchaseCategoryOption,
  PurchaseFormInitialValue,
  PurchaseFormItem,
  PurchaseSupplierOption,
} from "./types";

const emptyItem: PurchaseFormItem = {
  category_id: "",
  item_name: "",
  notes: "",
  qty: 1,
  unit_price: 0,
};
const noItems: PurchaseFormItem[] = [];

type PurchaseFormValues = { items: PurchaseFormItem[] };

function serializeItems(items: PurchaseFormItem[]) {
  return JSON.stringify(items.map((item) => {
    const payload = { ...item };
    delete payload.client_key;
    return payload;
  }));
}

type PurchaseFormProps = {
  action: (formData: FormData) => Promise<void>;
  categories: PurchaseCategoryOption[];
  defaultPurchaseDate?: string;
  defaultPurchaseNumber?: string;
  initialValue?: PurchaseFormInitialValue;
  submitLabel?: string;
  suppliers: PurchaseSupplierOption[];
};

export function PurchaseForm({
  action,
  categories,
  defaultPurchaseDate,
  defaultPurchaseNumber,
  initialValue,
  submitLabel = "Simpan Pembelian",
  suppliers,
}: PurchaseFormProps) {
  const form = useForm<PurchaseFormValues>({
    defaultValues: { items: initialValue?.items?.length ? initialValue.items : [emptyItem] },
  });
  const { append, fields, remove } = useFieldArray({ control: form.control, name: "items" });
  const items = useWatch({ control: form.control, name: "items" }) ?? noItems;
  const total = useMemo(() => calculatePurchaseTotal(items), [items]);

  return (
    <form action={action} className="space-y-6">
      <input name="items" type="hidden" value={serializeItems(items)} />
      <input name="receipt_path" type="hidden" value="" />
      <PurchaseHeaderFields
        defaultPurchaseDate={defaultPurchaseDate}
        defaultPurchaseNumber={defaultPurchaseNumber}
        initialValue={initialValue}
        suppliers={suppliers}
      />
      <UploadFileField id="receipt_file" label="Upload foto nota pembelian" />
      <section className="rounded-xl border border-border bg-[--surface] p-5">
        <PurchaseItemTable
          categories={categories}
          fields={fields}
          items={items}
          register={form.register}
          remove={remove}
          setValue={form.setValue}
        />
        <Button className="mt-4 w-full border-dashed" onClick={() => append({ ...emptyItem })} type="button" variant="outline">
          <Plus className="size-4" aria-hidden="true" /> Tambah Baris
        </Button>
        <div className="mt-4 rounded-lg bg-[--surface-muted] p-4 text-sm">
          Total pembelian: <strong>{formatRupiah(total)}</strong>
        </div>
      </section>
      <Button className="min-w-32" type="submit">{submitLabel}</Button>
    </form>
  );
}
