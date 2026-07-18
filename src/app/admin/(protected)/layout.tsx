import Link from "next/link";
import Logo from "@/components/Logo";
import { logout } from "../actions";

export default function AdminProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-navy-900">
      <header className="border-b border-white/5 bg-navy-950">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/admin" className="flex items-center gap-3">
            <Logo size={36} />
            <span className="font-serif-display text-sm tracking-wide text-cream">
              Yönetim Paneli
            </span>
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="text-xs uppercase tracking-wider text-cream/50 transition-colors hover:text-gold-300"
            >
              Çıkış Yap
            </button>
          </form>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
    </div>
  );
}
