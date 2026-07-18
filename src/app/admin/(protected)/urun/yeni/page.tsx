import ProductForm from "@/components/admin/ProductForm";
import { getCategories } from "@/lib/data";
import { createProduct } from "../actions";

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <div>
      <h1 className="mb-8 font-serif-display text-2xl tracking-wide text-cream">
        Kıyafet Ekle
      </h1>
      <ProductForm categories={categories} action={createProduct} />
    </div>
  );
}
