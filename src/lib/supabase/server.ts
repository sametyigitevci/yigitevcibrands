import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";
import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from "./config";

/** Herkese açık, salt-okunur veri erişimi için (anon key). */
export function createSupabaseReadClient() {
  if (!isSupabaseConfigured()) {
    throw new Error(
      "Supabase yapılandırılmamış. Lütfen NEXT_PUBLIC_SUPABASE_URL ve NEXT_PUBLIC_SUPABASE_ANON_KEY değerlerini .env.local dosyasına ekleyin."
    );
  }

  return createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY);
}
