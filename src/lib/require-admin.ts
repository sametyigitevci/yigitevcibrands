import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE, verifySessionToken } from "./admin-session";
import { ADMIN_SESSION_SECRET, isAdminAuthConfigured } from "./supabase/config";

export async function requireAdminSession() {
  if (!isAdminAuthConfigured()) redirect("/admin/login");

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  const valid = await verifySessionToken(token, ADMIN_SESSION_SECRET);
  if (!valid) redirect("/admin/login");
}
