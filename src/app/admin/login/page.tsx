"use client";

import { useActionState } from "react";
import Logo from "@/components/Logo";
import { login, type LoginState } from "../actions";

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(login, null);

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-900 px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center">
          <Logo size={72} />
          <h1 className="mt-4 font-serif-display text-xl tracking-wide text-cream">
            Yönetim Paneli
          </h1>
        </div>

        <form action={formAction} className="flex flex-col gap-4">
          <div>
            <label className="mb-1 block text-xs uppercase tracking-wider text-cream/50">
              E-posta
            </label>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              className="w-full rounded-md border border-white/10 bg-navy-800 px-4 py-3 text-sm text-cream outline-none focus:border-gold-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-wider text-cream/50">
              Şifre
            </label>
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              className="w-full rounded-md border border-white/10 bg-navy-800 px-4 py-3 text-sm text-cream outline-none focus:border-gold-500"
            />
          </div>

          {state?.error && (
            <p className="text-sm text-red-400">{state.error}</p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="mt-2 rounded-md bg-gold-500 py-3 text-sm uppercase tracking-[0.2em] text-navy-950 transition-colors hover:bg-gold-600 disabled:opacity-50"
          >
            {pending ? "Giriş yapılıyor..." : "Giriş Yap"}
          </button>
        </form>
      </div>
    </div>
  );
}
