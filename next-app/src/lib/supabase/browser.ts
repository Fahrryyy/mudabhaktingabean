import { createBrowserClient } from "@supabase/ssr";
import { getSupabasePublicEnv } from "@/lib/supabase/env";

export function createSupabaseBrowserClient() {
  const { url, anonKey } = getSupabasePublicEnv();
  return createBrowserClient(url, anonKey);
}

export async function testSupabaseBrowserConnection() {
  const supabase = createSupabaseBrowserClient();
  const { error } = await supabase.auth.getSession();

  if (error) {
    throw new Error(`Supabase connection failed: ${error.message}`);
  }

  return { ok: true as const };
}
