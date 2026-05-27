import { createClient } from "@supabase/supabase-js";
import { loadEnvConfig } from "@next/env";

import type { Database } from "../../types/database";

export function createSeedClient() {
  loadEnvConfig(process.cwd());

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url) throw new Error("NEXT_PUBLIC_SUPABASE_URL belum diisi.");
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY belum diisi.");

  return createClient<Database>(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export type SeedClient = ReturnType<typeof createSeedClient>;
