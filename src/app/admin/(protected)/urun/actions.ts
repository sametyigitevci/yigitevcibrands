"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseAdminClient } from "@/lib/supabase/admin-client";
import { requireAdminSession } from "@/lib/require-admin";
import { slugify } from "@/lib/slug";
import { uploadProductImage, deleteProductImages } from "@/lib/supabase/storage";

export type ProductFormState = { error?: string } | null;

type SizeInput = { label: string; inStock: boolean };

function parseSizes(formData: FormData): SizeInput[] {
  const raw = String(formData.get("sizesJson") ?? "[]");
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((s) => s && typeof s.label === "string" && s.label.trim())
      .map((s) => ({ label: String(s.label).trim(), inStock: Boolean(s.inStock) }));
  } catch {
    return [];
  }
}

async function uniqueSlug(
  supabase: ReturnType<typeof createSupabaseAdminClient>,
  base: string,
  excludeId?: string
) {
  let slug = base || "urun";
  let attempt = 0;
  while (true) {
    let query = supabase.from("products").select("id").eq("slug", slug);
    if (excludeId) query = query.neq("id", excludeId);
    const { data } = await query.maybeSingle();
    if (!data) return slug;
    attempt += 1;
    slug = `${base}-${attempt + 1}`;
  }
}

export async function createProduct(
  _prevState: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  await requireAdminSession();
  const supabase = createSupabaseAdminClient();

  const name = String(formData.get("name") ?? "").trim();
  const categoryId = String(formData.get("category_id") ?? "") || null;
  const description = String(formData.get("description") ?? "");
  const price = Number(formData.get("price") ?? 0);
  const buyLink = String(formData.get("buy_link") ?? "").trim();
  const sizes = parseSizes(formData);
  const images = formData.getAll("images").filter((f): f is File => f instanceof File && f.size > 0);

  if (!name) return { error: "Ürün adı zorunludur." };

  const slug = await uniqueSlug(supabase, slugify(name));

  const { data: product, error } = await supabase
    .from("products")
    .insert({ name, slug, category_id: categoryId, description, price, buy_link: buyLink })
    .select("id, slug")
    .single();

  if (error || !product) {
    return { error: "Ürün oluşturulamadı: " + (error?.message ?? "bilinmeyen hata") };
  }

  if (sizes.length > 0) {
    await supabase.from("product_sizes").insert(
      sizes.map((s, i) => ({
        product_id: product.id,
        size_label: s.label,
        in_stock: s.inStock,
        sort_order: i,
      }))
    );
  }

  for (let i = 0; i < images.length; i++) {
    try {
      const { url } = await uploadProductImage(supabase, product.slug, images[i]);
      await supabase.from("product_images").insert({ product_id: product.id, url, sort_order: i });
    } catch (e) {
      console.error("image upload failed", e);
    }
  }

  revalidatePath("/", "layout");
  redirect("/admin");
}

export async function updateProduct(
  productId: string,
  _prevState: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  await requireAdminSession();
  const supabase = createSupabaseAdminClient();

  const name = String(formData.get("name") ?? "").trim();
  const categoryId = String(formData.get("category_id") ?? "") || null;
  const description = String(formData.get("description") ?? "");
  const price = Number(formData.get("price") ?? 0);
  const buyLink = String(formData.get("buy_link") ?? "").trim();
  const sizes = parseSizes(formData);
  const images = formData.getAll("images").filter((f): f is File => f instanceof File && f.size > 0);
  const removedImageIds: string[] = JSON.parse(String(formData.get("removedImageIds") ?? "[]"));

  if (!name) return { error: "Ürün adı zorunludur." };

  const { data: existing } = await supabase
    .from("products")
    .select("slug")
    .eq("id", productId)
    .single();

  const slug = existing?.slug ?? slugify(name);

  const { error } = await supabase
    .from("products")
    .update({ name, category_id: categoryId, description, price, buy_link: buyLink })
    .eq("id", productId);

  if (error) {
    return { error: "Ürün güncellenemedi: " + error.message };
  }

  if (removedImageIds.length > 0) {
    const { data: toRemove } = await supabase
      .from("product_images")
      .select("id, url")
      .in("id", removedImageIds);
    if (toRemove && toRemove.length > 0) {
      await deleteProductImages(supabase, toRemove.map((i) => i.url));
      await supabase.from("product_images").delete().in("id", removedImageIds);
    }
  }

  await supabase.from("product_sizes").delete().eq("product_id", productId);
  if (sizes.length > 0) {
    await supabase.from("product_sizes").insert(
      sizes.map((s, i) => ({
        product_id: productId,
        size_label: s.label,
        in_stock: s.inStock,
        sort_order: i,
      }))
    );
  }

  const { count } = await supabase
    .from("product_images")
    .select("id", { count: "exact", head: true })
    .eq("product_id", productId);
  let nextSort = count ?? 0;

  for (const file of images) {
    try {
      const { url } = await uploadProductImage(supabase, slug, file);
      await supabase
        .from("product_images")
        .insert({ product_id: productId, url, sort_order: nextSort++ });
    } catch (e) {
      console.error("image upload failed", e);
    }
  }

  revalidatePath("/", "layout");
  redirect("/admin");
}

export async function deleteProduct(productId: string) {
  await requireAdminSession();
  const supabase = createSupabaseAdminClient();

  const { data: images } = await supabase
    .from("product_images")
    .select("url")
    .eq("product_id", productId);

  if (images && images.length > 0) {
    await deleteProductImages(supabase, images.map((i) => i.url));
  }

  await supabase.from("products").delete().eq("id", productId);
  revalidatePath("/", "layout");
}
