import "server-only";
import { createClient } from "@supabase/supabase-js";
import { getPublicEnv } from "../env.public";
import { getServerEnv } from "../env.server";

// Bypasses row-level security. Only use in trusted server code
// (cron job, admin actions) and always check who is calling first.
export function createSupabaseAdminClient() {
  const { supabaseUrl } = getPublicEnv();
  const { serviceRoleKey } = getServerEnv();

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}