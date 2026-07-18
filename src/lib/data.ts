import { createSupabaseReadClient } from "./supabase/server";
import { isSupabaseConfigured } from "./supabase/config";
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "./mock-data";
import type { Category, ProductWithRelations } from "./supabase/types";

const PRODUCT_SELECT =
  "*, category:categories(*), images:product_images(*), sizes:product_sizes(*)";

export async function getCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured()) return MOCK_CATEGORIES;

  const supabase = createSupabaseReadClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("getCategories error", error);
    return [];
  }
  return data ?? [];
}

export async function getProducts(categorySlug?: string): Promise<ProductWithRelations[]> {
  if (!isSupabaseConfigured()) {
    if (!categorySlug) return MOCK_PRODUCTS;
    return MOCK_PRODUCTS.filter((p) => p.category?.slug === categorySlug);
  }

  const supabase = createSupabaseReadClient();
  let query = supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .order("sort_order", { ascending: true, foreignTable: "product_images" })
    .order("sort_order", { ascending: true, foreignTable: "product_sizes" })
    .order("created_at", { ascending: false });

  if (categorySlug) {
    const { data: category } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", categorySlug)
      .maybeSingle();
    if (!category) return [];
    query = query.eq("category_id", category.id);
  }

  const { data, error } = await query;
  if (error) {
    console.error("getProducts error", error);
    return [];
  }
  return (data as unknown as ProductWithRelations[]) ?? [];
}

export async function getProductBySlug(slug: string): Promise<ProductWithRelations | null> {
  if (!isSupabaseConfigured()) {
    return MOCK_PRODUCTS.find((p) => p.slug === slug) ?? null;
  }

  const supabase = createSupabaseReadClient();
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .order("sort_order", { ascending: true, foreignTable: "product_images" })
    .order("sort_order", { ascending: true, foreignTable: "product_sizes" })
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("getProductBySlug error", error);
    return null;
  }
  return (data as unknown as ProductWithRelations) ?? null;
}

export async function getProductById(id: string): Promise<ProductWithRelations | null> {
  if (!isSupabaseConfigured()) {
    return MOCK_PRODUCTS.find((p) => p.id === id) ?? null;
  }

  const supabase = createSupabaseReadClient();
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .order("sort_order", { ascending: true, foreignTable: "product_images" })
    .order("sort_order", { ascending: true, foreignTable: "product_sizes" })
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getProductById error", error);
    return null;
  }
  return (data as unknown as ProductWithRelations) ?? null;
}
