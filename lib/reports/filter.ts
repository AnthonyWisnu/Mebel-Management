import { endOfMonth, format, startOfMonth } from "date-fns";
import { id } from "date-fns/locale";

export type ReportFilter = {
  endDate: string;
  label: string;
  startDate: string;
};

function singleValue(value: string | null) {
  return value?.trim() || null;
}

function validDate(value: string | null) {
  return value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : null;
}

export function resolveReportFilter(searchParams: URLSearchParams): ReportFilter {
  const start = validDate(singleValue(searchParams.get("startDate")));
  const end = validDate(singleValue(searchParams.get("endDate")));

  if (start && end) {
    const startDate = start <= end ? start : end;
    const endDate = start <= end ? end : start;

    return {
      endDate,
      label: `${formatDisplayDate(startDate)} sampai ${formatDisplayDate(endDate)}`,
      startDate,
    };
  }

  const now = new Date();
  const year = Number(singleValue(searchParams.get("year")) ?? now.getFullYear());
  const month = Number(singleValue(searchParams.get("month")) ?? now.getMonth() + 1);
  const date = new Date(year, month - 1, 1);

  return {
    endDate: format(endOfMonth(date), "yyyy-MM-dd"),
    label: format(date, "MMMM yyyy", { locale: id }),
    startDate: format(startOfMonth(date), "yyyy-MM-dd"),
  };
}

export function isWithinReportFilter(value: string | null | undefined, filter: ReportFilter) {
  if (!value) return false;

  const date = value.slice(0, 10);
  return date >= filter.startDate && date <= filter.endDate;
}

function formatDisplayDate(value: string) {
  return format(new Date(value), "dd MMMM yyyy", { locale: id });
}
