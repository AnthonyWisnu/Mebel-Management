import { CurrencyCell } from "@/components/tables/currency-cell";

type PurchaseDetailItem = {
  category_name: string;
  id: string;
  item_name: string;
  qty: number;
  total: number;
  unit_price: number;
};

export function PurchaseItemsTable({ items }: { items: PurchaseDetailItem[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-[--surface]">
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr><th className="px-4 py-3 text-left">Kategori</th><th className="px-4 py-3 text-left">Item</th><th className="px-4 py-3 text-right">Qty</th><th className="px-4 py-3 text-right">Harga</th><th className="px-4 py-3 text-right">Total</th></tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr className="border-t border-border" key={item.id}>
              <td className="px-4 py-3.5">{item.category_name}</td>
              <td className="px-4 py-3.5">{item.item_name}</td>
              <td className="px-4 py-3.5 text-right">{item.qty}</td>
              <td className="px-4 py-3.5"><CurrencyCell value={Number(item.unit_price)} /></td>
              <td className="px-4 py-3.5"><CurrencyCell value={Number(item.total)} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
