# Stage 1: Foundation — Инициализация, база данных, дизайн-система

> **Цель:** Создать прочный фундамент проекта — Next.js app, Prisma schema, дизайн-систему, базовые layouts и перенести существующие компоненты.

---

## 📋 Prerequisites

- Node.js 20+
- PostgreSQL (local или cloud — Neon/Supabase)
- Git

---

## ✅ Checklist

### 1.1 — Инициализация проекта
- [ ] Создать Next.js 16 проект в `c:\Users\AsusROG\Desktop\agsite`
- [ ] Настроить TypeScript, ESLint
- [ ] Установить зависимости:
  ```
  framer-motion lucide-react zustand clsx tailwind-merge
  class-variance-authority
  prisma @prisma/client
  next-auth@5 @auth/prisma-adapter
  zod
  server-only
  ```
- [ ] Настроить `next.config.ts` (images, reactCompiler)
- [ ] Создать `.env.local` и `.env.example`
- [ ] Настроить `.gitignore`

### 1.2 — Design System (globals.css)
- [ ] Перенести и улучшить цветовую палитру из AgrarSite
- [ ] Добавить полную шкалу green, slate, amber, red
- [ ] Настроить шрифты (Inter + Plus Jakarta Sans)
- [ ] Базовые utility-классы (section-padding, gradient-text, glass)
- [ ] CSS анимации (fadeInUp, float, shimmer, slideIn)
- [ ] Scrollbar styling
- [ ] Skeleton loader styles

### 1.3 — Database Schema (Prisma)
- [ ] Создать `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Admin {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String   // bcrypt hashed
  name      String
  role      String   @default("admin") // admin, super_admin
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Category {
  id          String     @id @default(cuid())
  slug        String     @unique
  nameRu      String
  nameKk      String     @default("")
  nameEn      String     @default("")
  descRu      String?
  descKk      String?
  descEn      String?
  icon        String?    // Lucide icon name
  image       String?    // Cloudinary URL
  parentId    String?
  parent      Category?  @relation("CategoryTree", fields: [parentId], references: [id])
  children    Category[] @relation("CategoryTree")
  products    Product[]
  sortOrder   Int        @default(0)
  isActive    Boolean    @default(true)
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
}

model Product {
  id             String            @id @default(cuid())
  slug           String            @unique
  sku            String            @unique
  nameRu         String
  nameKk         String            @default("")
  nameEn         String            @default("")
  descRu         String?           @db.Text
  descKk         String?           @db.Text
  descEn         String?           @db.Text
  shortDescRu    String?
  shortDescKk    String?
  shortDescEn    String?
  price          Decimal           @db.Decimal(10, 2)
  oldPrice       Decimal?          @db.Decimal(10, 2)
  costPrice      Decimal?          @db.Decimal(10, 2)
  currency       String            @default("KZT")
  stock          Int               @default(0)
  lowStockAlert  Int               @default(5)
  unit           String            @default("шт") // шт, кг, л, т
  weight         Decimal?          @db.Decimal(10, 3) // kg
  volume         Decimal?          @db.Decimal(10, 3) // liters
  brand          String?
  manufacturer   String?
  countryOrigin  String?
  categoryId     String
  category       Category          @relation(fields: [categoryId], references: [id])
  images         ProductImage[]
  attributes     ProductAttribute[]
  badges         String[]          // ["popular", "new", "sale", "bestseller"]
  isActive       Boolean           @default(true)
  isFeatured     Boolean           @default(false)
  rating         Decimal           @default(0) @db.Decimal(2, 1)
  reviewCount    Int               @default(0)
  viewCount      Int               @default(0)
  orderItems     OrderItem[]
  promotions     ProductPromotion[]
  metaTitleRu    String?
  metaTitleKk    String?
  metaTitleEn    String?
  metaDescRu     String?
  metaDescKk     String?
  metaDescEn     String?
  createdAt      DateTime          @default(now())
  updatedAt      DateTime          @updatedAt

  @@index([categoryId])
  @@index([slug])
  @@index([isActive, isFeatured])
  @@index([price])
}

model ProductImage {
  id        String  @id @default(cuid())
  url       String
  alt       String?
  sortOrder Int     @default(0)
  productId String
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)
}

model ProductAttribute {
  id        String  @id @default(cuid())
  nameRu    String
  nameKk    String  @default("")
  nameEn    String  @default("")
  valueRu   String
  valueKk   String  @default("")
  valueEn   String  @default("")
  sortOrder Int     @default(0)
  productId String
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)
}

model Order {
  id            String      @id @default(cuid())
  orderNumber   String      @unique // AG-20260420-001
  status        String      @default("new") // new, confirmed, processing, shipped, delivered, cancelled
  items         OrderItem[]
  subtotal      Decimal     @db.Decimal(10, 2)
  deliveryFee   Decimal     @default(0) @db.Decimal(10, 2)
  discount      Decimal     @default(0) @db.Decimal(10, 2)
  total         Decimal     @db.Decimal(10, 2)
  currency      String      @default("KZT")
  // Customer info
  customerName  String
  customerPhone String
  customerEmail String?
  // Delivery
  deliveryMethod String?    // pickup, courier, post
  deliveryAddress String?   @db.Text
  deliveryCity    String?
  deliveryNote    String?   @db.Text
  // Payment
  paymentMethod  String?    // cash, card, transfer
  paymentStatus  String     @default("pending") // pending, paid, refunded
  // Meta
  notes         String?     @db.Text
  adminNotes    String?     @db.Text
  source        String      @default("website") // website, phone, whatsapp
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt

  @@index([status])
  @@index([orderNumber])
  @@index([createdAt])
}

model OrderItem {
  id        String  @id @default(cuid())
  orderId   String
  order     Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)
  productId String
  product   Product @relation(fields: [productId], references: [id])
  nameRu    String  // Snapshot name at time of order
  quantity  Int
  price     Decimal @db.Decimal(10, 2) // Price at time of order
  total     Decimal @db.Decimal(10, 2)
}

model Banner {
  id           String   @id @default(cuid())
  titleRu      String?
  titleKk      String?
  titleEn      String?
  subtitleRu   String?
  subtitleKk   String?
  subtitleEn   String?
  imageDesktop String   // Cloudinary URL (1920x600)
  imageMobile  String?  // Cloudinary URL (768x400)
  link         String?
  buttonTextRu String?
  buttonTextKk String?
  buttonTextEn String?
  position     String   @default("hero") // hero, catalog, sidebar
  sortOrder    Int      @default(0)
  isActive     Boolean  @default(true)
  startDate    DateTime?
  endDate      DateTime?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}

model Promotion {
  id           String             @id @default(cuid())
  nameRu       String
  nameKk       String             @default("")
  nameEn       String             @default("")
  descRu       String?
  type         String             // percentage, fixed, freeShipping
  value        Decimal            @db.Decimal(10, 2) // discount value
  minOrderAmount Decimal?         @db.Decimal(10, 2)
  products     ProductPromotion[]
  isActive     Boolean            @default(true)
  startDate    DateTime
  endDate      DateTime
  createdAt    DateTime           @default(now())
  updatedAt    DateTime           @updatedAt
}

model ProductPromotion {
  id          String    @id @default(cuid())
  productId   String
  product     Product   @relation(fields: [productId], references: [id], onDelete: Cascade)
  promotionId String
  promotion   Promotion @relation(fields: [promotionId], references: [id], onDelete: Cascade)

  @@unique([productId, promotionId])
}
```

- [ ] Создать `src/lib/db.ts` (Prisma singleton)
- [ ] Запустить `npx prisma generate` и `npx prisma db push`

### 1.4 — Seed Data
- [ ] Создать `prisma/seed.ts`:
  - 8 категорий (удобрения, защита, микроэлементы, биостимуляторы, кальций, активаторы роста, жидкие, сухие)
  - 16-24 товара с фото (эмодзи пока, реальные фото на Stage 6)
  - 1 admin user (admin@agroelite.kz / admin123)
  - 3-5 баннеров
  - 2-3 демо-заказа

### 1.5 — Перенос компонентов из AgrarSite
- [ ] Перенести все компоненты из `src/components/store/`
- [ ] Перенести `src/lib/utils.ts` и `src/lib/constants.ts`
- [ ] Перенести i18n setup (`dictionaries.ts` + JSON файлы)
- [ ] Перенести `globals.css`
- [ ] Перенести layouts и pages
- [ ] Проверить что всё работает (`npm run dev`)

### 1.6 — Базовые layout-ы
- [ ] Root layout (`src/app/layout.tsx`)
- [ ] Store layout (`src/app/[lang]/layout.tsx`) — с Header + Footer
- [ ] Admin layout (`src/app/admin/layout.tsx`) — Sidebar + Topbar
- [ ] Создать `src/app/[lang]/not-found.tsx`
- [ ] Создать `src/app/admin/login/page.tsx` (заглушка)

### 1.7 — Shared утилиты
- [ ] `src/lib/utils.ts` — расширить (formatDate, generateOrderNumber, getLocalizedField)
- [ ] `src/lib/constants.ts` — расширить
- [ ] `src/lib/validations.ts` — Zod schemas (product, order, category)
- [ ] `src/types/index.ts` — TypeScript types
- [ ] `src/stores/cart-store.ts` — Zustand cart (add, remove, update qty, clear)
- [ ] `src/stores/ui-store.ts` — Zustand UI state (search open, mobile menu)

---

## 📁 Файлы для создания

```
prisma/schema.prisma
prisma/seed.ts
src/lib/db.ts
src/lib/validations.ts
src/lib/auth.ts (заглушка)
src/types/index.ts
src/stores/cart-store.ts
src/stores/ui-store.ts
src/app/admin/layout.tsx (заглушка)
src/app/admin/login/page.tsx (заглушка)
src/app/[lang]/not-found.tsx
```

---

## 🧪 Тестирование Stage 1

1. `npm run dev` — сайт запускается без ошибок
2. Главная страница отображается корректно на ru/kk/en
3. `npx prisma studio` — база данных видна и заполнена seed data
4. Header, Hero, Categories, Products, FAQ, CTA, Footer — всё на месте
5. Мобильное меню работает
6. Language switcher работает

---

## 📝 Заметки

- Prisma требует PostgreSQL. Если нет локального — используй Neon (free tier)
- Seed script должен быть идемпотентный (upsert вместо create)
- Admin layout — минимальная заглушка, полная реализация в Stage 4
- Cart store инициализируется с persistence через localStorage
