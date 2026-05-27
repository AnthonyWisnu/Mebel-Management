import { format } from "date-fns";

export function todayInputDate() {
  return format(new Date(), "yyyy-MM-dd");
}
