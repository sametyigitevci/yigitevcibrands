import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import SizeBadges from "@/components/SizeBadges";
import RevealOnScroll from "@/components/RevealOnScroll";
import { getProductBySlug } from "@/lib/data";

const currency = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const hasBuyLink = Boolean(product.buy_link);

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="grid gap-12 md:grid-cols-2">
        <RevealOnScroll y={16}>
          <ProductGallery images={product.images} name={product.name} />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1} y={16}>
          {product.category && (
            <p className="mb-2 text-xs uppercase tracking-[0.3em] text-gold-500/70">
              {product.category.name}
            </p>
          )}
          <h1 className="font-serif-display text-3xl tracking-wide text-cream">
            {product.name}
          </h1>
          <p className="mt-3 text-2xl text-gold-500">{currency.format(product.price)}</p>

          <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-cream/70">
            {product.description}
          </p>

          {product.sizes.length > 0 && (
            <div className="mt-8">
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-cream/50">Beden</p>
              <SizeBadges sizes={product.sizes} />
            </div>
          )}

          <a
            href={hasBuyLink ? product.buy_link : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!hasBuyLink}
            className={
              "mt-10 inline-flex w-full items-center justify-center rounded-md border py-4 text-sm uppercase tracking-[0.2em] transition-colors sm:w-auto sm:px-12 " +
              (hasBuyLink
                ? "border-gold-500 bg-gold-500 text-navy-950 hover:bg-gold-600"
                : "cursor-not-allowed border-white/10 text-cream/30")
            }
          >
            {hasBuyLink ? "Satın Al" : "Satın alma linki eklenmedi"}
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}
