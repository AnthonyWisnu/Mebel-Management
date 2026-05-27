import { createBrowserClient } from "@supabase/ssr";

import type { Database } from "@/types/database";
import { getSupabaseEnv } from "./env";

export function createClient() {
  const { key, url } = getSupabaseEnv();

  return createBrowserClient<Database>(url, key);
}
