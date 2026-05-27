"use client";

import { Trash2 } from "lucide-react";
import type {
  FieldArrayWithId,
  UseFieldArrayRemove,
  UseFormRegister,
  UseFormSetValue,
} from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { PurchaseCategoryOption, PurchaseFormItem } from "./types";

type PurchaseFormValues = { items: PurchaseFormItem[] };

type PurchaseItemTableProps = {
  categories: PurchaseCategoryOption[];
  fields: FieldArrayWithId<PurchaseFormValues, "items", "id">[];
  items: PurchaseFormItem[];
  register: UseFormRegister<PurchaseFormValues>;
  remove: UseFieldArrayRemove;
  setValue: UseFormSetValue<PurchaseFormValues>;
};

export function PurchaseItemTable(props: PurchaseItemTableProps) {
  const { categories, fields, items, register, remove, setValue } = props;

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr><th className="px-3 py-3 text-left">Kategori</th><th className="px-3 py-3 text-left">Item</th><th className="px-3 py-3">Qty</th><th className="px-3 py-3">Harga</th><th /></tr>
        </thead>
        <tbody>
          {fields.map((field, index) => (
            <tr className="border-t border-border" key={field.id}>
              <td className="px-3 py-3">
                <input type="hidden" {...register(`items.${index}.notes`)} />
                <CategorySelect
                  categories={categories}
                  item={items[index]}
                  onChange={(value) => setValue(`items.${index}.category_id`, value, { shouldDirty: true })}
                />
              </td>
              <td className="px-3 py-3"><Input required {...register(`items.${index}.item_name`)} /></td>
              <td className="px-3 py-3"><Input min="1" type="number" {...register(`items.${index}.qty`, { valueAsNumber: true })} /></td>
              <td className="px-3 py-3"><Input min="0" type="number" {...register(`items.${index}.unit_price`, { valueAsNumber: true })} /></td>
              <td className="px-3 py-3 text-right">
                {fields.length > 1 ? (
                  <Button onClick={() => remove(index)} size="icon" type="button" variant="outline">
                    <Trash2 className="size-4" aria-hidden="true" />
                  </Button>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CategorySelect({ categories, item, onChange }: {
  categories: PurchaseCategoryOption[];
  item?: PurchaseFormItem;
  onChange: (value: string) => void;
}) {
  return (
    <select className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm" onChange={(e) => onChange(e.target.value)} required value={item?.category_id ?? ""}>
      <option value="">Pilih kategori</option>
      {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
    </select>
  );
}
