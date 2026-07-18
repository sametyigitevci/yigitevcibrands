import Logo from "@/components/Logo";
import ProductGrid from "@/components/ProductGrid";
import RevealOnScroll from "@/components/RevealOnScroll";
import { getProducts } from "@/lib/data";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div>
      <section className="bg-noise relative overflow-hidden border-b border-white/5 px-6 py-24 text-center sm:py-32">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-800/40 via-transparent to-navy-900" />
        <div className="relative mx-auto flex max-w-2xl flex-col items-center">
          <RevealOnScroll y={0}>
            <Logo size={104} />
          </RevealOnScroll>
          <RevealOnScroll delay={0.15}>
            <h1 className="mt-8 font-serif-display text-4xl tracking-wide text-cream sm:text-5xl">
              <span className="text-gradient-gold">Yiğit Evci</span> Brand&apos;s
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.28}>
            <p className="mt-5 text-balance text-sm leading-relaxed text-cream/60 sm:text-base">
              Zamansız çizgiler, seçkin kumaşlar. Erkek giyiminde sade ve
              sakin bir zarafet arayanlar için özenle seçilmiş bir koleksiyon.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <RevealOnScroll>
          <h2 className="mb-8 font-serif-display text-xl tracking-wide text-cream/90">
            Tüm Ürünler
          </h2>
        </RevealOnScroll>
        <ProductGrid products={products} />
      </section>
    </div>
  );
}
