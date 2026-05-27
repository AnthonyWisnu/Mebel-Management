import { formatDateIndonesia } from "@/lib/formatters/date";

type DateCellProps = {
  value: string;
};

export function DateCell({ value }: DateCellProps) {
  return <span className="text-sm text-[--text-primary]">{formatDateIndonesia(value)}</span>;
}
