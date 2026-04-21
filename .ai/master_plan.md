# 🌿 AgroElite — Master Implementation Plan

> Современный production-ready e-commerce сайт для аграрных удобрений и товаров сельского хозяйства

---

## 📋 Обзор проекта

**Проект:** AgroElite — профессиональный интернет-магазин аграрных удобрений  
**Целевая аудитория:** Фермеры, агробизнес, частные покупатели (Казахстан)  
**Локали:** Русский (основной), Қазақша, English  
**Валюта:** KZT (₸)

---

## 🏗️ Tech Stack

| Слой | Технология | Обоснование |
|------|-----------|-------------|
| **Framework** | Next.js 16 (App Router) | SSR/SSG, API Routes, React 19 |
| **Language** | TypeScript 5 | Type safety |
| **Styling** | Tailwind CSS v4 | Utility-first, production-ready |
| **Animations** | Framer Motion | Smooth micro-interactions |
| **State** | Zustand | Lightweight cart/UI state |
| **Database** | PostgreSQL + Prisma ORM | Relational data, type-safe |
| **Auth** | NextAuth.js v5 | Admin auth, extensible |
| **Images** | Cloudinary | Upload, optimization, CDN |
| **Icons** | Lucide React | Consistent, tree-shakeable |
| **Fonts** | Inter + Plus Jakarta Sans | Premium typography |
| **Email** | Resend | Transactional emails |
| **Deploy** | Vercel | Edge-optimized hosting |

---

## 📐 Архитектура проекта

```
src/
├── app/
│   ├── [lang]/                    # Storefront (i18n)
│   │   ├── page.tsx               # Homepage
│   │   ├── layout.tsx             # Store layout
│   │   ├── catalog/               # Catalog & product pages
│   │   ├── cart/                   # Cart page
│   │   ├── checkout/              # Checkout flow
│   │   ├── order/                 # Order confirmation
│   │   └── dictionaries/          # i18n JSON files
│   ├── admin/                     # Admin panel (no i18n)
│   │   ├── layout.tsx             # Admin layout
│   │   ├── login/                 # Admin login
│   │   ├── dashboard/             # Main dashboard
│   │   ├── products/              # CRUD products
│   │   ├── categories/            # CRUD categories
│   │   ├── orders/                # Order management
│   │   ├── banners/               # Banner management
│   │   └── promotions/            # Discounts & promos
│   ├── api/                       # API Routes
│   │   ├── auth/                  # NextAuth
│   │   ├── products/              # Product CRUD
│   │   ├── categories/            # Category CRUD
│   │   ├── orders/                # Order management
│   │   ├── upload/                # Image upload
│   │   └── banners/               # Banner API
│   └── globals.css                # Design system
├── components/
│   ├── store/                     # Storefront components
│   │   ├── header/
│   │   ├── footer/
│   │   ├── hero/
│   │   ├── sections/
│   │   ├── catalog/               # Filters, product grid, search
│   │   ├── product/               # Product detail components
│   │   ├── cart/                   # Cart components
│   │   └── common/                # Shared UI (buttons, badges)
│   ├── admin/                     # Admin components
│   │   ├── layout/                # Sidebar, topbar
│   │   ├── forms/                 # Product/category forms
│   │   ├── tables/                # Data tables
│   │   └── common/                # Admin shared UI
│   └── ui/                        # Shared design system components
├── lib/
│   ├── db.ts                      # Prisma client
│   ├── auth.ts                    # NextAuth config
│   ├── utils.ts                   # Utilities
│   ├── constants.ts               # App constants
│   ├── validations.ts             # Zod schemas
│   └── cloudinary.ts              # Image upload helpers
├── stores/
│   ├── cart-store.ts              # Cart state (Zustand)
│   └── ui-store.ts                # UI state
├── types/
│   └── index.ts                   # Shared TypeScript types
└── prisma/
    ├── schema.prisma              # Database schema
    └── seed.ts                    # Seed data
```

---

## 🗓️ Stages Overview

Проект разбит на 6 последовательных этапов. Каждый этап — отдельный файл для удобной работы в разных чатах.

| # | Stage | Файл | Время | Статус |
|---|-------|------|-------|--------|
| 1 | **Foundation** — Инициализация, дизайн-система, база данных, layout | [stage_1_foundation.md](./stage_1_foundation.md) | ~2-3 сессии | ⬜ |
| 2 | **Storefront** — Главная, каталог, карточка товара, поиск, фильтры | [stage_2_storefront.md](./stage_2_storefront.md) | ~3-4 сессии | ⬜ |
| 3 | **Cart & Checkout** — Корзина, оформление заказа, подтверждение | [stage_3_cart_checkout.md](./stage_3_cart_checkout.md) | ~2-3 сессии | ⬜ |
| 4 | **Admin Panel** — Авторизация, дашборд, CRUD товаров/категорий | [stage_4_admin_panel.md](./stage_4_admin_panel.md) | ~3-4 сессии | ⬜ |
| 5 | **Admin Advanced** — Заказы, баннеры, акции, аналитика | [stage_5_admin_advanced.md](./stage_5_admin_advanced.md) | ~2-3 сессии | ⬜ |
| 6 | **Polish & Deploy** — SEO, performance, адаптив, deployment | [stage_6_polish_deploy.md](./stage_6_polish_deploy.md) | ~1-2 сессии | ⬜ |

---

## 🎨 Дизайн-система

### Цветовая палитра
- **Primary:** Green scale (50-950) — природа, рост, доверие
- **Accent:** Amber/Orange — CTA, бейджи, акценты
- **Neutral:** Slate scale — текст, фоны, бордеры
- **Semantic:** Red (ошибки), Green (успех), Blue (инфо)

### Типографика
- **Headings:** Plus Jakarta Sans (600-800)
- **Body:** Inter (300-700)

### Компоненты
- Rounded corners: 2xl (16px) для карточек, xl (12px) для кнопок
- Shadows: Цветные тени (shadow-primary-500/20)
- Glass effects: backdrop-blur для header при скролле
- Animations: Fade-in-up, scale, hover lift

---

## 📊 Database Schema (Prisma)

Ключевые модели:

```
Product ←→ Category (many-to-one)
Product ←→ ProductImage (one-to-many)
Product ←→ ProductAttribute (one-to-many)
Order ←→ OrderItem (one-to-many)
Order ←→ User (many-to-one, nullable)
Banner (standalone)
Promotion ←→ Product (many-to-many)
Admin (auth users)
```

---

## 🔑 Принципы разработки

1. **Mobile-first** — Адаптив от 320px до 2560px
2. **Server Components** — Максимум логики на сервере
3. **Type Safety** — Zod validation на всех boundaries
4. **Performance** — Image optimization, lazy loading, ISR
5. **SEO** — Metadata API, structured data, sitemap
6. **Accessibility** — ARIA labels, keyboard navigation
7. **Scalability** — Модульная архитектура, чистые абстракции

---

## 🔗 Существующий код (AgrarSite)

Из предыдущей реализации уже есть компоненты, которые будут перенесены и улучшены:

### ✅ Уже готово (перенести)
- Header с навигацией, языками, поиском, мобильное меню
- HeroSection с анимациями и статистикой
- CategoriesSection (8 категорий с иконками)
- ProductsSection (карточки с бейджами, ценами, рейтингом)
- AdvantagesSection, WhyUsSection, ReviewsSection
- FAQSection, CTASection
- Footer с контактами и ссылками
- WhatsAppButton
- i18n (ru/kk/en dictionaries)
- Design tokens (globals.css)
- Utils (formatPrice, cn, slugify)

### ❌ Нужно создать
- Database schema (Prisma) и seed data
- API routes для всех CRUD операций
- Cart store и UI (Zustand)
- Cart page, Checkout page
- Catalog page с фильтрами и поиском
- Product detail page
- Admin panel (полностью)
- Auth (NextAuth for admin)
- Image upload (Cloudinary)
- Order management system
- SEO optimization (metadata, sitemap, structured data)

---

## 🚀 Как начать работу с этапом

При переходе в новый чат, отправьте:

```
Прочитай файлы из .ai/ папки в c:\Users\AsusROG\Desktop\agsite — 
начни с master_plan.md, затем stage_N_xxx.md — продолжай работу по плану Stage N.
```

Каждый stage-файл содержит:
- ✅ Детальный checklist задач
- 📁 Список файлов для создания/изменения
- 💻 Примеры кода и структуры
- 🧪 Шаги для тестирования
- 📝 Заметки и зависимости
