import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";
import { SUPABASE_SERVICE_ROLE_KEY, SUPABASE_URL, isSupabaseWriteConfigured } from "./config";

/**
 * Servis rolü anahtarıyla oluşturulan istemci; RLS'i bypass eder.
 * Sadece admin server action'ları içinde, requireAdminSession() ile
 * oturum doğrulandıktan sonra kullanılmalıdır.
 */
export function createSupabaseAdminClient() {
  if (!isSupabaseWriteConfigured()) {
    throw new Error(
      "Supabase servis anahtarı yapılandırılmamış. Lütfen SUPABASE_SERVICE_ROLE_KEY değerini .env.local dosyasına ekleyin."
    );
  }

  return createClient<Database>(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
