import Link from "next/link";
import Image from "next/image";
import { getProducts } from "@/lib/data";
import { isSupabaseConfigured, isSupabaseWriteConfigured } from "@/lib/supabase/config";
import DeleteProductButton from "./DeleteProductButton";

export const dynamic = "force-dynamic";

const currency = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div>
      {!isSupabaseConfigured() && (
        <div className="mb-8 rounded-md border border-gold-700/40 bg-gold-500/10 px-4 py-3 text-sm text-gold-200">
          Supabase yapılandırılmamış — burada örnek (mock) veriler gösteriliyor. Ürün
          ekleme/düzenleme/silme işlemleri devre dışı. README&apos;deki kurulum adımlarını
          tamamlayın.
        </div>
      )}
      {isSupabaseConfigured() && !isSupabaseWriteConfigured() && (
        <div className="mb-8 rounded-md border border-gold-700/40 bg-gold-500/10 px-4 py-3 text-sm text-gold-200">
          SUPABASE_SERVICE_ROLE_KEY tanımlı değil — ürün ekleme/düzenleme/silme işlemleri
          başarısız olur. README&apos;deki kurulum adımlarını tamamlayın.
        </div>
      )}

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif-display text-2xl tracking-wide text-cream">Ürünler</h1>
        <Link
          href="/admin/urun/yeni"
          className="whitespace-nowrap rounded-md bg-gold-500 px-5 py-2.5 text-sm uppercase tracking-wider text-navy-950 transition-colors hover:bg-gold-600"
        >
          + Kıyafet Ekle
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        {products.length === 0 && (
          <p className="text-cream/50">Henüz ürün eklenmedi.</p>
        )}
        {products.map((product) => (
          <div
            key={product.id}
            className="flex items-center gap-4 rounded-md border border-white/5 bg-navy-800/60 p-3"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded bg-navy-700">
              {product.images[0] && (
                <Image
                  src={product.images[0].url}
                  alt={product.name}
                  fill
                  unoptimized={product.images[0].url.startsWith("data:")}
                  sizes="64px"
                  className="object-cover"
                />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate text-cream/90">{product.name}</p>
              <p className="text-xs text-cream/40">
                {product.category?.name ?? "Kategorisiz"} · {currency.format(product.price)}
              </p>
            </div>
            <Link
              href={`/admin/urun/${product.id}/duzenle`}
              className="text-xs uppercase tracking-wider text-gold-400 hover:text-gold-300"
            >
              Düzenle
            </Link>
            <DeleteProductButton productId={product.id} productName={product.name} />
          </div>
        ))}
      </div>
    </div>
  );
}
