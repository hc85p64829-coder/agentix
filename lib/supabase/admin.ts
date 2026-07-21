import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Service-role client for privileged, server-only operations (webhooks, admin actions).
// Bypasses RLS — callers must enforce their own authorization checks.
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createSupabaseClient(url, key, { auth: { persistSession: false } });
}
