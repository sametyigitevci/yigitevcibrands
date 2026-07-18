import Image from "next/image";
import Link from "next/link";
import Logo from "@/components/Logo";
import RevealOnScroll from "@/components/RevealOnScroll";

const DEPARTMENTS = [
  {
    href: "/erkek-giyim",
    label: "Erkek Giyim",
    image: "/secim-erkek-giyim.jpg",
  },
  {
    href: "/kategori/canta",
    label: "Çantalar",
    image: "/secim-cantalar.jpg",
  },
];

export default function DepartmentSelectPage() {
  return (
    <div className="bg-noise flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <RevealOnScroll y={0}>
        <Logo size={88} />
      </RevealOnScroll>
      <RevealOnScroll delay={0.12}>
        <h1 className="mt-6 text-center font-serif-display text-2xl tracking-wide text-cream sm:text-3xl">
          <span className="text-gradient-gold">Yiğit Evci</span> Brand&apos;s
        </h1>
      </RevealOnScroll>
      <RevealOnScroll delay={0.22}>
        <p className="mt-3 text-center text-xs uppercase tracking-[0.3em] text-cream/40">
          Koleksiyonunuzu seçin
        </p>
      </RevealOnScroll>

      <div className="mt-12 grid w-full max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
        {DEPARTMENTS.map((dept, i) => (
          <RevealOnScroll key={dept.href} delay={0.3 + i * 0.12} y={30}>
            <Link
              href={dept.href}
              className="group relative block aspect-[3/4] w-full overflow-hidden rounded-lg border border-gold-700/30 sm:aspect-[4/5]"
            >
              <Image
                src={dept.image}
                alt={dept.label}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                priority
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent transition-colors duration-500 group-hover:from-navy-950/95" />
              <div className="absolute inset-0 flex items-end justify-center pb-8">
                <span className="font-serif-display text-xl uppercase tracking-[0.25em] text-gold-300 transition-colors duration-300 group-hover:text-gold-100 sm:text-2xl">
                  {dept.label}
                </span>
              </div>
            </Link>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}
