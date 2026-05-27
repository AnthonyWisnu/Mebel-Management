import { CurrencyCell } from "@/components/tables/currency-cell";

type SalesDetailItem = {
  id: string;
  line_total: number;
  product_name: string;
  qty: number;
  total_order_cost: number;
  unit_price: number;
};

type SalesItemsTableProps = {
  items: SalesDetailItem[];
  showCost?: boolean;
};

export function SalesItemsTable({ items, showCost = true }: SalesItemsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-[--surface]">
      <table className="w-full text-sm">
        <thead className="bg-[--surface-muted] text-xs uppercase text-[--text-secondary]">
          <tr>
            <th className="px-4 py-3 text-left">Produk</th>
            <th className="px-4 py-3 text-right">Qty</th>
            <th className="px-4 py-3 text-right">Harga</th>
            <th className="px-4 py-3 text-right">Total</th>
            {showCost ? <th className="px-4 py-3 text-right">Biaya</th> : null}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr className="border-t border-border" key={item.id}>
              <td className="px-4 py-3.5">{item.product_name}</td>
              <td className="px-4 py-3.5 text-right">{item.qty}</td>
              <td className="px-4 py-3.5"><CurrencyCell value={Number(item.unit_price)} /></td>
              <td className="px-4 py-3.5"><CurrencyCell value={Number(item.line_total)} /></td>
              {showCost ? (
                <td className="px-4 py-3.5">
                  <CurrencyCell value={Number(item.total_order_cost)} />
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
