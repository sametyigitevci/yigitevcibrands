# Yiğit Evci Brand's

Next.js (App Router) + Supabase ile geliştirilmiş erkek giyim butiği sitesi. Admin panelinden
eklenen ürünler, fotoğraflar ve stok durumu **canlı sitede yeniden deploy etmeye gerek kalmadan**
anında görünür — çünkü tüm veri Supabase (Postgres + Storage) üzerinde tutulur.

## 1. Supabase Projesi Kurulumu

1. [supabase.com](https://supabase.com) üzerinden ücretsiz bir hesap açıp yeni bir proje oluşturun.
2. Proje oluşunca sol menüden **SQL Editor**'e girin, bu depodaki [`supabase/schema.sql`](supabase/schema.sql)
   dosyasının tüm içeriğini yapıştırıp **Run** ile çalıştırın. Bu işlem:
   - `categories`, `products`, `product_images`, `product_sizes` tablolarını oluşturur
   - Herkesin okuyabildiği güvenlik kurallarını (RLS) ekler
   - `product-images` adında herkese açık bir Storage bucket'ı oluşturur ve izinlerini ayarlar
   - Örnek kategorileri (Tişört, Gömlek, Pantolon, Ceket, Çanta, Ayakkabı, Aksesuar) ekler
3. Sol menüden **Project Settings > API** kısmına girip şu iki değeri kopyalayın:
   - `Project URL`
   - `anon public` anahtarı
   - `service_role` gizli anahtarı (ürün ekleme/düzenleme/silme için gerekir — **kimseyle paylaşmayın**)

Admin girişi Supabase'in kendi kullanıcı sistemini kullanmaz — e-posta ve şifreyi doğrudan siz
belirlersiniz (bkz. aşağıdaki ortam değişkenleri). Bu yüzden Supabase Dashboard'da ayrıca bir
kullanıcı oluşturmanıza gerek yoktur.

## 2. Ortam Değişkenleri

`.env.local.example` dosyasını `.env.local` olarak kopyalayıp değerleri girin:

```bash
cp .env.local.example .env.local
```

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...

ADMIN_EMAIL=magaza@yigitevci.com
ADMIN_PASSWORD=guclu-bir-sifre-belirleyin
ADMIN_SESSION_SECRET=rastgele-ve-uzun-bir-metin
```

- `ADMIN_EMAIL` / `ADMIN_PASSWORD`: `/admin/login` sayfasından giriş yaparken kullanılacak bilgiler
  — istediğiniz değerleri yazabilirsiniz, Supabase ile bir ilgisi yoktur.
- `ADMIN_SESSION_SECRET`: giriş oturumunu imzalamak için kullanılan gizli bir metin. Rastgele,
  tahmin edilemez bir değer olmalı (örn. `openssl rand -hex 32` ile üretebilirsiniz).

Bu değerler girilmeden site, örnek (mock) verilerle çalışır — arayüzü görebilirsiniz ama admin
girişi ve ürün ekleme/düzenleme/silme yapılamaz.

## 3. Yerel Geliştirme

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) adresini açın. Admin girişine, ana sayfadaki
hamburger menüsünü açıp panelin en altındaki küçük **"Giriş Yap"** yazısından ulaşabilirsiniz
(bilerek göze çarpmayacak şekilde tasarlandı — normal ziyaretçiler için anlamsız bir link, sadece
sizin bildiğiniz bir giriş kapısı).

## 4. Vercel'e Deploy

1. Bu projeyi bir GitHub reposuna push edin.
2. [vercel.com](https://vercel.com) üzerinden "New Project" ile bu repoyu içe aktarın.
3. **Environment Variables** kısmına yukarıdaki tüm değişkenleri ekleyin (`NEXT_PUBLIC_SUPABASE_URL`,
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`,
   `ADMIN_SESSION_SECRET`).
4. Deploy edin. Satın aldığınız domain'i Vercel proje ayarlarından **Domains** kısmına ekleyip
   DNS kayıtlarını Vercel'in verdiği şekilde güncelleyin.

Bundan sonra admin panelinden yapılan her değişiklik (ürün ekleme, fotoğraf yükleme, stok
işaretleme) **siteye anında yansır** — tekrar GitHub'a push ya da yeniden deploy gerekmez.

## Nasıl Kullanılır (Mağaza Sahibi için)

- **Giriş yapmak:** Ana sayfada sağ üstteki menüye (☰) tıklayın, panelin en altındaki küçük
  "Giriş Yap" yazısına basın, `.env.local`'da belirlediğiniz e-posta ve şifreyle giriş yapın.
- **Ürün eklemek:** Girişten sonra "+ Kıyafet Ekle" → isim, kategori, fiyat, satın alma linki
  (WhatsApp/ödeme linki), tanıtım yazısı, bedenler ve fotoğrafları girip Kaydet'e basın.
- **Stok durumu:** Her beden satırındaki "Mevcut" kutusunun işaretini kaldırırsanız, o beden ürün
  sayfasında üstü çizili olarak görünür ve tükendiğini belirtir.
- **Satın Al butonu:** Ürün sayfasındaki "Satın Al" butonu, o ürün için girdiğiniz linke (örn.
  WhatsApp sipariş linki) yeni sekmede yönlendirir. Site üzerinde gerçek bir ödeme işlemi yapılmaz.
- **Düzenleme/silme:** `/admin` sayfasındaki ürün listesinden "Düzenle" ya da "Sil" ile işlem
  yapabilirsiniz.

## Teknik Yapı

- **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**
- **Framer Motion** ile scroll-reveal, hamburger menü ve galeri animasyonları
- **Supabase**: Postgres (ürün verisi, anon key ile herkese açık okuma) + Storage (fotoğraflar)
- **Admin oturumu**: Supabase Auth kullanılmaz. `/admin/login`, `.env.local`'daki `ADMIN_EMAIL` /
  `ADMIN_PASSWORD` ile karşılaştırma yapar; başarılı girişte imzalı (HMAC), süresi dolan bir
  `httpOnly` çerez oluşturur. Ürün ekleme/düzenleme/silme işlemleri bu çerez doğrulandıktan sonra
  `SUPABASE_SERVICE_ROLE_KEY` ile (RLS'i bypass ederek) yapılır — bu anahtar hiçbir zaman
  client'a gönderilmez.
- Route yapısı:
  - `/` — ana sayfa, tüm ürünler
  - `/kategori/[slug]` — kategoriye göre filtrelenmiş ürünler
  - `/urun/[slug]` — ürün detay sayfası
  - `/admin/login` — admin girişi (hamburger menüsündeki gizli linkten ulaşılır)
  - `/admin` — ürün listesi, `/admin/urun/yeni` — ürün ekleme, `/admin/urun/[id]/duzenle` — düzenleme
- `supabase/schema.sql` — veritabanı şeması ve güvenlik kuralları (tek seferlik kurulum dosyası)
