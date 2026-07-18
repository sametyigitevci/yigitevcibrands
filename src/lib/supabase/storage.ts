import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./types";

const BUCKET = "product-images";

export async function uploadProductImage(
  supabase: SupabaseClient<Database>,
  productSlug: string,
  file: File
) {
  const ext = file.name.split(".").pop() || "jpg";
  const path = `${productSlug}/${crypto.randomUUID()}.${ext}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    contentType: file.type || undefined,
    upsert: false,
  });

  if (error) throw error;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return { url: data.publicUrl, path };
}

export function storagePathFromUrl(url: string) {
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const idx = url.indexOf(marker);
  if (idx === -1) return null;
  return url.slice(idx + marker.length);
}

export async function deleteProductImages(
  supabase: SupabaseClient<Database>,
  urls: string[]
) {
  const paths = urls.map(storagePathFromUrl).filter((p): p is string => Boolean(p));
  if (paths.length === 0) return;
  await supabase.storage.from(BUCKET).remove(paths);
}
