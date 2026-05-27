import { endOfWeek, startOfWeek } from "date-fns";

export function getWeekRange(date: Date) {
  return {
    end: endOfWeek(date, { weekStartsOn: 1 }),
    start: startOfWeek(date, { weekStartsOn: 1 }),
  };
}
