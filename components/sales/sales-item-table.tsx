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
import type { SalesFormValues } from "./sales-form-data";
import type { SalesFormItem, SalesProductOption } from "./types";

type SalesItemTableProps = {
  fields: FieldArrayWithId<SalesFormValues, "items", "id">[];
  items: SalesFormItem[];
  products: SalesProductOption[];
  register: UseFormRegister<SalesFormValues>;
  remove: UseFieldArrayRemove;
  setValue: UseFormSetValue<SalesFormValues>;
};

export function SalesItemTable(props: SalesItemTableProps) {
  const { fields, items, products, register, remove, setValue } = props;
  function selectProduct(index: number, productId: string) {
    const product = products.find((item) => item.id === productId);
    setValue(`items.${index}.product_id`, productId, { shouldDirty: true });
    setValue(`items.${index}.product_name`, product?.name ?? "", { shouldDirty: true });
    setValue(`items.${index}.unit_price`, Number(product?.default_unit_price ?? 0), { shouldDirty: true });
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr><th className="px-3 py-3 text-left">Produk</th><th className="px-3 py-3">Qty</th><th className="px-3 py-3">Harga</th><th className="px-3 py-3">Biaya</th><th /></tr>
        </thead>
        <tbody>
          {fields.map((field, index) => (
            <tr className="border-t border-border" key={field.id}>
              <td className="px-3 py-3">
                <input type="hidden" {...register(`items.${index}.custom_description`)} />
                <ProductSelect
                  item={items[index]}
                  onSelect={(value) => selectProduct(index, value)}
                  products={products}
                />
                <Input
                  className="mt-2"
                  placeholder="Nama barang custom"
                  {...register(`items.${index}.product_name`)}
                />
              </td>
              <td className="px-3 py-3"><Input min="1" type="number" {...register(`items.${index}.qty`, { valueAsNumber: true })} /></td>
              <td className="px-3 py-3"><Input min="0" step="1000" type="number" {...register(`items.${index}.unit_price`, { valueAsNumber: true })} /></td>
              <td className="px-3 py-3"><Input min="0" step="1000" type="number" {...register(`items.${index}.total_order_cost`, { valueAsNumber: true })} /></td>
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

function ProductSelect({ item, onSelect, products }: { item?: SalesFormItem; onSelect: (value: string) => void; products: SalesProductOption[] }) {
  return (
    <select className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm" onChange={(e) => onSelect(e.target.value)} value={item?.product_id ?? ""}>
      <option value="">Pilih produk</option>
      {products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}
    </select>
  );
}
