import type { ProductSize } from "@/lib/supabase/types";

export default function SizeBadges({ sizes }: { sizes: ProductSize[] }) {
  if (sizes.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map((size) => (
        <span
          key={size.id}
          title={size.in_stock ? undefined : "Tükendi"}
          className={
            "flex h-11 w-11 items-center justify-center rounded-md border text-sm " +
            (size.in_stock
              ? "border-gold-700/40 text-cream/90"
              : "relative border-white/10 text-cream/30 line-through")
          }
        >
          {size.size_label}
        </span>
      ))}
    </div>
  );
}
