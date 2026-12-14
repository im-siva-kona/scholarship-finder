import { createBrowserClient } from "@supabase/ssr";
import { getPublicEnv } from "../env.public";

export function createSupabaseBrowserClient() {
  const env = getPublicEnv();
  return createBrowserClient(env.supabaseUrl, env.supabaseAnonKey);
}