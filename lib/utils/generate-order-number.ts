import { format } from "date-fns";
import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/types/database";

type OrderNumberKind = "purchase" | "sale";
type Supabase = SupabaseClient<Database>;

export async function generateOrderNumber(
  supabase: Supabase,
  kind: OrderNumberKind,
  date = new Date()
) {
  const config = getOrderNumberConfig(kind);
  const day = format(date, "yyyyMMdd");
  const prefix = `${config.prefix}-${day}`;
  const count = await countDailyRecords(supabase, kind, prefix);

  return `${prefix}-${String(count + 1).padStart(4, "0")}`;
}

function getOrderNumberConfig(kind: OrderNumberKind) {
  if (kind === "sale") return { prefix: "PSN" };

  return { prefix: "PBL" };
}

async function countDailyRecords(
  supabase: Supabase,
  kind: OrderNumberKind,
  prefix: string
) {
  const query =
    kind === "sale"
      ? supabase
          .from("sales")
          .select("id", { count: "exact", head: true })
          .like("order_number", `${prefix}-%`)
      : supabase
          .from("purchases")
          .select("id", { count: "exact", head: true })
          .like("purchase_number", `${prefix}-%`);

  const { count, error } = await query;
  if (error) throw error;

  return count ?? 0;
}
