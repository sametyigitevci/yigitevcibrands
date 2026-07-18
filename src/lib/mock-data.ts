import type { Category, ProductWithRelations } from "./supabase/types";

/**
 * Supabase henüz yapılandırılmadığında yerel geliştirmede arayüzü
 * önizleyebilmek için kullanılan örnek veri. Gerçek veri Supabase'den gelir.
 */
export const MOCK_CATEGORIES: Category[] = [
  { id: "c1", name: "Tişört", slug: "tisort", sort_order: 1, created_at: "" },
  { id: "c2", name: "Gömlek", slug: "gomlek", sort_order: 2, created_at: "" },
  { id: "c3", name: "Pantolon", slug: "pantolon", sort_order: 3, created_at: "" },
  { id: "c4", name: "Ceket", slug: "ceket", sort_order: 4, created_at: "" },
  { id: "c5", name: "Çanta", slug: "canta", sort_order: 5, created_at: "" },
  { id: "c6", name: "Ayakkabı", slug: "ayakkabi", sort_order: 6, created_at: "" },
];

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='800' viewBox='0 0 600 800'%3E%3Crect width='600' height='800' fill='%23111a2e'/%3E%3Ctext x='50%25' y='50%25' font-family='Georgia, serif' font-size='28' fill='%23c9a961' text-anchor='middle' dominant-baseline='middle'%3EYi%C4%9Fit Evci%3C/text%3E%3C/svg%3E";

function mockProduct(
  id: string,
  name: string,
  slug: string,
  category: Category,
  price: number,
  outOfStockSizes: string[] = []
): ProductWithRelations {
  const sizeLabels = ["S", "M", "L", "XL"];
  return {
    id,
    name,
    slug,
    category_id: category.id,
    description:
      "Premium kumaştan üretilen, günlük ve şık kombinler için ideal bir parça. Yiğit Evci Brand's kalitesiyle uzun ömürlü kullanım sağlar.",
    price,
    buy_link: "https://wa.me/900000000000",
    created_at: "",
    category,
    images: [
      { id: `${id}-i1`, product_id: id, url: PLACEHOLDER_IMAGE, sort_order: 0 },
    ],
    sizes: sizeLabels.map((label, i) => ({
      id: `${id}-s${i}`,
      product_id: id,
      size_label: label,
      in_stock: !outOfStockSizes.includes(label),
      sort_order: i,
    })),
  };
}

export const MOCK_PRODUCTS: ProductWithRelations[] = [
  mockProduct("p1", "Oversize Tişört", "oversize-tisort", MOCK_CATEGORIES[0], 649, ["S"]),
  mockProduct("p2", "Slim Fit Gömlek", "slim-fit-gomlek", MOCK_CATEGORIES[1], 899),
  mockProduct("p3", "Keten Pantolon", "keten-pantolon", MOCK_CATEGORIES[2], 1099, ["XL"]),
  mockProduct("p4", "Yünlü Ceket", "yunlu-ceket", MOCK_CATEGORIES[3], 2199),
  mockProduct("p5", "Deri Çanta", "deri-canta", MOCK_CATEGORIES[4], 1799),
  mockProduct("p6", "Klasik Ayakkabı", "klasik-ayakkabi", MOCK_CATEGORIES[5], 1499, ["S", "M"]),
];
