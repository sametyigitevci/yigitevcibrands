"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  createSessionToken,
} from "@/lib/admin-session";
import { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SESSION_SECRET, isAdminAuthConfigured } from "@/lib/supabase/config";

export type LoginState = { error?: string } | null;

function timingSafeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function login(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  if (!isAdminAuthConfigured()) {
    return {
      error:
        "Admin girişi yapılandırılmamış. .env.local dosyasına ADMIN_EMAIL, ADMIN_PASSWORD ve ADMIN_SESSION_SECRET ekleyin.",
    };
  }

  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!timingSafeEqual(email, ADMIN_EMAIL) || !timingSafeEqual(password, ADMIN_PASSWORD)) {
    return { error: "Giriş başarısız: e-posta veya şifre hatalı." };
  }

  const token = await createSessionToken(ADMIN_SESSION_SECRET);
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_MAX_AGE_SECONDS,
  });

  redirect("/admin");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
  redirect("/admin/login");
}
