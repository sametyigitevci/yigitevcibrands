import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { getCategories, getProductById } from "@/lib/data";
import { updateProduct } from "../../actions";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [categories, product] = await Promise.all([getCategories(), getProductById(id)]);

  if (!product) notFound();

  const boundUpdate = updateProduct.bind(null, product.id);

  return (
    <div>
      <h1 className="mb-8 font-serif-display text-2xl tracking-wide text-cream">
        Kıyafeti Düzenle
      </h1>
      <ProductForm categories={categories} product={product} action={boundUpdate} />
    </div>
  );
}
