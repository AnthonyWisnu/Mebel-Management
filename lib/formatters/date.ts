import { format } from "date-fns";
import { id } from "date-fns/locale";

export function formatDateIndonesia(date: Date | string) {
  return format(new Date(date), "d MMMM yyyy", { locale: id });
}

export function formatWeekPeriod(start: Date | string, end: Date | string) {
  const startText = format(new Date(start), "EEEE, d MMMM yyyy", { locale: id });
  const endText = format(new Date(end), "EEEE, d MMMM yyyy", { locale: id });

  return `${startText} - ${endText}`;
}
