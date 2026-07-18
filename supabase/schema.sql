-- Yiğit Evci Brand's — Supabase şeması
-- Bu dosyayı Supabase projenizde SQL Editor'e yapıştırıp çalıştırın.

create extension if not exists "pgcrypto";

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category_id uuid references categories(id) on delete set null,
  description text not null default '',
  price numeric(10, 2) not null default 0,
  buy_link text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  url text not null,
  sort_order int not null default 0
);

create table if not exists product_sizes (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  size_label text not null,
  in_stock boolean not null default true,
  sort_order int not null default 0
);

create index if not exists product_images_product_id_idx on product_images(product_id);
create index if not exists product_sizes_product_id_idx on product_sizes(product_id);
create index if not exists products_category_id_idx on products(category_id);

-- Row Level Security: herkes okuyabilir. Yazma işlemleri (ürün ekleme/düzenleme/silme)
-- uygulama tarafında SUPABASE_SERVICE_ROLE_KEY ile yapılır; bu anahtar RLS'i bypass eder,
-- bu yüzden burada ayrıca bir "yazma" policy'sine gerek yoktur. Admin girişi Supabase Auth
-- değil, .env.local'daki ADMIN_EMAIL/ADMIN_PASSWORD ile uygulama içinde doğrulanır.
alter table categories enable row level security;
alter table products enable row level security;
alter table product_images enable row level security;
alter table product_sizes enable row level security;

create policy "public read categories" on categories for select using (true);
create policy "public read products" on products for select using (true);
create policy "public read product_images" on product_images for select using (true);
create policy "public read product_sizes" on product_sizes for select using (true);

-- Storage: ürün fotoğrafları için "product-images" adında public bir bucket oluşturulur.
-- Yükleme/silme işlemleri de servis anahtarıyla (RLS bypass) yapıldığından herkese açık
-- okuma dışında ayrı bir storage policy'sine gerek yoktur.
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "public read product-images" on storage.objects for select
  using (bucket_id = 'product-images');

-- Başlangıç kategorileri (isteğe bağlı, düzenleyebilirsiniz)
insert into categories (name, slug, sort_order) values
  ('Tişört', 'tisort', 1),
  ('Gömlek', 'gomlek', 2),
  ('Pantolon', 'pantolon', 3),
  ('Ceket', 'ceket', 4),
  ('Çanta', 'canta', 5),
  ('Ayakkabı', 'ayakkabi', 6),
  ('Aksesuar', 'aksesuar', 7)
on conflict (slug) do nothing;
