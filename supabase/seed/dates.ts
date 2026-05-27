import { addDays, format, startOfWeek, subDays } from "date-fns";

export function dateDaysAgo(days: number) {
  return format(subDays(new Date(), days), "yyyy-MM-dd");
}

export function currentWeekRange() {
  const start = startOfWeek(new Date(), { weekStartsOn: 1 });

  return {
    days: Array.from({ length: 5 }, (_, index) => format(addDays(start, index), "yyyy-MM-dd")),
    end: format(addDays(start, 6), "yyyy-MM-dd"),
    start: format(start, "yyyy-MM-dd"),
  };
}

export function paidAtThisWeek() {
  const start = startOfWeek(new Date(), { weekStartsOn: 1 });
  return addDays(start, 5).toISOString();
}
