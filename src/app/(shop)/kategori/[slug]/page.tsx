import { notFound } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import RevealOnScroll from "@/components/RevealOnScroll";
import { getCategories, getProducts } from "@/lib/data";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === slug);

  if (!category) notFound();

  const products = await getProducts(slug);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <RevealOnScroll>
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-gold-500/70">Koleksiyon</p>
        <h1 className="mb-10 font-serif-display text-3xl tracking-wide text-cream">
          {category.name}
        </h1>
      </RevealOnScroll>
      <ProductGrid products={products} />
    </section>
  );
}
