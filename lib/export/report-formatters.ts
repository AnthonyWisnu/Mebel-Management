import { format } from "date-fns";

export function formatReportDate(value?: string | null) {
  if (!value) return "-";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";

  return format(date, "dd/MM/yyyy");
}

export function formatReportPeriod(start?: string | null, end?: string | null) {
  return `${formatReportDate(start)} - ${formatReportDate(end)}`;
}
