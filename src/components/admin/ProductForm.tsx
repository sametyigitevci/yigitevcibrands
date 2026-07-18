"use client";

import Image from "next/image";
import { useActionState, useRef, useState } from "react";
import type { Category, ProductWithRelations } from "@/lib/supabase/types";
import type { ProductFormState } from "@/app/admin/(protected)/urun/actions";

type SizeInput = { label: string; inStock: boolean };

const DEFAULT_SIZES: SizeInput[] = [
  { label: "S", inStock: true },
  { label: "M", inStock: true },
  { label: "L", inStock: true },
  { label: "XL", inStock: true },
];

export default function ProductForm({
  categories,
  product,
  action,
}: {
  categories: Category[];
  product?: ProductWithRelations;
  action: (state: ProductFormState, formData: FormData) => Promise<ProductFormState>;
}) {
  const [state, formAction, pending] = useActionState<ProductFormState, FormData>(action, null);

  const [sizes, setSizes] = useState<SizeInput[]>(
    product && product.sizes.length > 0
      ? product.sizes.map((s) => ({ label: s.size_label, inStock: s.in_stock }))
      : DEFAULT_SIZES
  );

  const [removedImageIds, setRemovedImageIds] = useState<string[]>([]);
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const existingImages = (product?.images ?? []).filter(
    (img) => !removedImageIds.includes(img.id)
  );

  function syncFileInput(files: File[]) {
    const dt = new DataTransfer();
    files.forEach((f) => dt.items.add(f));
    if (fileInputRef.current) fileInputRef.current.files = dt.files;
    setNewFiles(files);
  }

  function handleFilesSelected(fileList: FileList | null) {
    if (!fileList) return;
    syncFileInput([...newFiles, ...Array.from(fileList)]);
  }

  function removeNewFile(index: number) {
    syncFileInput(newFiles.filter((_, i) => i !== index));
  }

  function updateSize(index: number, patch: Partial<SizeInput>) {
    setSizes((prev) => prev.map((s, i) => (i === index ? { ...s, ...patch } : s)));
  }

  function addSizeRow() {
    setSizes((prev) => [...prev, { label: "", inStock: true }]);
  }

  function removeSizeRow(index: number) {
    setSizes((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <form action={formAction} className="flex flex-col gap-8">
      <input type="hidden" name="sizesJson" value={JSON.stringify(sizes)} />
      <input type="hidden" name="removedImageIds" value={JSON.stringify(removedImageIds)} />

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs uppercase tracking-wider text-cream/50">
            Ürün Adı
          </label>
          <input
            name="name"
            required
            defaultValue={product?.name}
            className="w-full rounded-md border border-white/10 bg-navy-800 px-4 py-3 text-sm text-cream outline-none focus:border-gold-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs uppercase tracking-wider text-cream/50">
            Kategori
          </label>
          <select
            name="category_id"
            defaultValue={product?.category_id ?? ""}
            className="w-full rounded-md border border-white/10 bg-navy-800 px-4 py-3 text-sm text-cream outline-none focus:border-gold-500"
          >
            <option value="">Kategorisiz</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs uppercase tracking-wider text-cream/50">
            Fiyat (₺)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            name="price"
            required
            defaultValue={product?.price}
            className="w-full rounded-md border border-white/10 bg-navy-800 px-4 py-3 text-sm text-cream outline-none focus:border-gold-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs uppercase tracking-wider text-cream/50">
            Satın Al Linki
          </label>
          <input
            type="url"
            name="buy_link"
            placeholder="https://wa.me/90..."
            defaultValue={product?.buy_link}
            className="w-full rounded-md border border-white/10 bg-navy-800 px-4 py-3 text-sm text-cream outline-none focus:border-gold-500"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs uppercase tracking-wider text-cream/50">
          Tanıtım Yazısı
        </label>
        <textarea
          name="description"
          rows={5}
          defaultValue={product?.description}
          className="w-full rounded-md border border-white/10 bg-navy-800 px-4 py-3 text-sm text-cream outline-none focus:border-gold-500"
        />
      </div>

      <div>
        <p className="mb-2 text-xs uppercase tracking-wider text-cream/50">Bedenler</p>
        <div className="flex flex-col gap-2">
          {sizes.map((size, i) => (
            <div key={i} className="flex items-center gap-3">
              <input
                value={size.label}
                onChange={(e) => updateSize(i, { label: e.target.value })}
                placeholder="Beden (örn. M)"
                className="w-32 rounded-md border border-white/10 bg-navy-800 px-3 py-2 text-sm text-cream outline-none focus:border-gold-500"
              />
              <label className="flex items-center gap-2 text-sm text-cream/70">
                <input
                  type="checkbox"
                  checked={size.inStock}
                  onChange={(e) => updateSize(i, { inStock: e.target.checked })}
                  className="h-4 w-4 accent-gold-500"
                />
                Mevcut
              </label>
              <button
                type="button"
                onClick={() => removeSizeRow(i)}
                className="ml-auto text-xs text-cream/40 hover:text-red-400"
              >
                Kaldır
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addSizeRow}
          className="mt-3 text-xs uppercase tracking-wider text-gold-400 hover:text-gold-300"
        >
          + Beden Ekle
        </button>
      </div>

      <div>
        <p className="mb-2 text-xs uppercase tracking-wider text-cream/50">Fotoğraflar</p>

        {existingImages.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-3">
            {existingImages.map((img) => (
              <div key={img.id} className="relative h-24 w-24 overflow-hidden rounded-md">
                <Image
                  src={img.url}
                  alt=""
                  fill
                  unoptimized={img.url.startsWith("data:")}
                  sizes="96px"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setRemovedImageIds((prev) => [...prev, img.id])}
                  className="absolute right-1 top-1 rounded-full bg-navy-950/80 px-2 py-0.5 text-[10px] text-cream hover:bg-red-500/80"
                >
                  Kaldır
                </button>
              </div>
            ))}
          </div>
        )}

        {newFiles.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-3">
            {newFiles.map((file, i) => (
              <div key={i} className="relative h-24 w-24 overflow-hidden rounded-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={URL.createObjectURL(file)}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeNewFile(i)}
                  className="absolute right-1 top-1 rounded-full bg-navy-950/80 px-2 py-0.5 text-[10px] text-cream hover:bg-red-500/80"
                >
                  Kaldır
                </button>
              </div>
            ))}
          </div>
        )}

        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFilesSelected(e.dataTransfer.files);
          }}
          onClick={() => fileInputRef.current?.click()}
          className="cursor-pointer rounded-md border-2 border-dashed border-white/10 px-4 py-8 text-center text-sm text-cream/40 transition-colors hover:border-gold-500/50"
        >
          Fotoğrafları sürükleyip bırakın ya da seçmek için tıklayın
        </div>
        <input
          ref={fileInputRef}
          type="file"
          name="images"
          multiple
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFilesSelected(e.target.files)}
        />
      </div>

      {state?.error && <p className="text-sm text-red-400">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="self-start rounded-md bg-gold-500 px-8 py-3 text-sm uppercase tracking-[0.2em] text-navy-950 transition-colors hover:bg-gold-600 disabled:opacity-50"
      >
        {pending ? "Kaydediliyor..." : "Kaydet"}
      </button>
    </form>
  );
}
