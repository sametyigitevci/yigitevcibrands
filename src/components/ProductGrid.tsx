import RevealOnScroll from "./RevealOnScroll";
import ProductCard from "./ProductCard";
import type { ProductWithRelations } from "@/lib/supabase/types";

export default function ProductGrid({ products }: { products: ProductWithRelations[] }) {
  if (products.length === 0) {
    return (
      <p className="py-16 text-center text-cream/50">
        Bu kategoride henüz ürün eklenmedi.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product, i) => (
        <RevealOnScroll key={product.id} delay={(i % 8) * 0.05}>
          <ProductCard product={product} />
        </RevealOnScroll>
      ))}
    </div>
  );
}
