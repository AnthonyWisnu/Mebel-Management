import { formatRupiah } from "@/lib/formatters/currency";

type CurrencyCellProps = {
  value: number;
};

export function CurrencyCell({ value }: CurrencyCellProps) {
  return (
    <span className="block text-right font-mono text-sm font-medium">
      {formatRupiah(value)}
    </span>
  );
}
