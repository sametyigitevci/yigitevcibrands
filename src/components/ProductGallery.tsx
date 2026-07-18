"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProductImage } from "@/lib/supabase/types";

export default function ProductGallery({
  images,
  name,
}: {
  images: ProductImage[];
  name: string;
}) {
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div>
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-navy-800">
        <AnimatePresence mode="wait">
          {current ? (
            <motion.div
              key={current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0"
            >
              <Image
                src={current.url}
                alt={name}
                fill
                unoptimized={current.url.startsWith("data:")}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </motion.div>
          ) : (
            <div className="flex h-full items-center justify-center text-cream/30">
              Görsel yok
            </div>
          )}
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3">
          {images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setActive(i)}
              className={
                "relative h-16 w-16 overflow-hidden rounded-md border transition-colors " +
                (i === active ? "border-gold-500" : "border-white/10 opacity-60 hover:opacity-100")
              }
            >
              <Image
                src={img.url}
                alt=""
                fill
                unoptimized={img.url.startsWith("data:")}
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
