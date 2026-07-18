import Navbar from "@/components/Navbar";
import Logo from "@/components/Logo";

export const dynamic = "force-dynamic";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-white/5 bg-navy-950 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center">
          <Logo size={40} />
          <p className="font-serif-display text-sm tracking-[0.2em] text-gold-500/70">
            YİĞİT EVCİ BRAND&apos;S
          </p>
          <p className="text-xs text-cream/40">
            © {new Date().getFullYear()} Yiğit Evci Brand&apos;s. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </>
  );
}
