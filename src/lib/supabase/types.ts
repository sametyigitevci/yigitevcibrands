export type Category = {
  id: string;
  name: string;
  slug: string;
  sort_order: number;
  created_at: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  category_id: string | null;
  description: string;
  price: number;
  buy_link: string;
  created_at: string;
};

export type ProductImage = {
  id: string;
  product_id: string;
  url: string;
  sort_order: number;
};

export type ProductSize = {
  id: string;
  product_id: string;
  size_label: string;
  in_stock: boolean;
  sort_order: number;
};

export type ProductWithRelations = Product & {
  category: Category | null;
  images: ProductImage[];
  sizes: ProductSize[];
};

export type Database = {
  public: {
    Tables: {
      categories: {
        Row: Category;
        Insert: Partial<Category> & { name: string; slug: string };
        Update: Partial<Category>;
        Relationships: [];
      };
      products: {
        Row: Product;
        Insert: Partial<Product> & { name: string; slug: string };
        Update: Partial<Product>;
        Relationships: [];
      };
      product_images: {
        Row: ProductImage;
        Insert: Partial<ProductImage> & { product_id: string; url: string };
        Update: Partial<ProductImage>;
        Relationships: [];
      };
      product_sizes: {
        Row: ProductSize;
        Insert: Partial<ProductSize> & { product_id: string; size_label: string };
        Update: Partial<ProductSize>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
