"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { ProductWithRelations } from "@/lib/supabase/types";

const currency = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

export default function ProductCard({ product }: { product: ProductWithRelations }) {
  const cover = product.images[0]?.url;
  const allSoldOut = product.sizes.length > 0 && product.sizes.every((s) => !s.in_stock);

  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.35, ease: "easeOut" }}>
      <Link href={`/urun/${product.slug}`} className="group block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-navy-800">
          {cover ? (
            <Image
              src={cover}
              alt={product.name}
              fill
              unoptimized={cover.startsWith("data:")}
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-cream/30">
              Görsel yok
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {allSoldOut && (
            <span className="absolute left-3 top-3 rounded-full bg-navy-950/80 px-3 py-1 text-[11px] uppercase tracking-wider text-gold-300">
              Tükendi
            </span>
          )}
        </div>
        <div className="mt-3 flex items-start justify-between gap-2">
          <div>
            <p className="text-sm text-cream/90 transition-colors group-hover:text-gold-300">
              {product.name}
            </p>
            {product.category && (
              <p className="text-xs text-cream/40">{product.category.name}</p>
            )}
          </div>
          <p className="whitespace-nowrap text-sm text-gold-500">{currency.format(product.price)}</p>
        </div>
      </Link>
    </motion.div>
  );
}
