"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Category } from "@/lib/supabase/types";

export default function CategoryMenu({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        onClick={() => setOpen((v) => !v)}
        className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full border border-gold-700/40 transition-colors hover:border-gold-500 cursor-pointer"
      >
        <motion.span
          className="block h-[1.5px] w-5 bg-gold-300"
          animate={open ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        />
        <motion.span
          className="block h-[1.5px] w-5 bg-gold-300"
          animate={open ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.2 }}
        />
        <motion.span
          className="block h-[1.5px] w-5 bg-gold-300"
          animate={open ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-navy-950/70 backdrop-blur-sm"
            />
            <motion.aside
              key="panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 z-40 flex h-full w-[82vw] max-w-sm flex-col border-l border-gold-700/30 bg-navy-800/95 px-8 py-24 shadow-2xl"
            >
              <p className="font-serif-display text-sm uppercase tracking-[0.3em] text-gold-500/80">
                Koleksiyon
              </p>
              <nav className="mt-8 flex flex-col gap-1">
                <Link
                  href="/erkek-giyim"
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between border-b border-white/5 py-4 text-lg text-cream/90 transition-colors hover:text-gold-300"
                >
                  Tüm Ürünler
                  <span className="translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                    →
                  </span>
                </Link>
                {categories.map((cat, i) => (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                  >
                    <Link
                      href={`/kategori/${cat.slug}`}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between border-b border-white/5 py-4 text-lg text-cream/90 transition-colors hover:text-gold-300"
                    >
                      {cat.name}
                      <span className="translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                        →
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <Link
                href="/admin/login"
                onClick={() => setOpen(false)}
                className="mt-auto pt-8 text-xs text-cream/20 transition-colors hover:text-cream/40"
              >
                Giriş Yap
              </Link>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
