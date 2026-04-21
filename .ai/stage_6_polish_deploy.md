# Stage 6: Polish & Deploy — SEO, производительность, адаптив, деплой

> **Цель:** Финальная полировка — SEO-оптимизация, производительность, real images, полный responsive, deployment.

> **Зависимости:** Stage 5 (Admin Advanced) должен быть завершён.

---

## ✅ Checklist

### 6.1 — SEO Optimization

#### Metadata API
- [ ] Каждая страница — уникальный `generateMetadata()`
- [ ] Dynamic OG images (Next.js ImageResponse)
- [ ] Favicon set: favicon.ico, apple-touch-icon, manifest.json
- [ ] Structured Data (JSON-LD):
  - Organization
  - BreadcrumbList
  - Product (на карточках товаров)
  - WebSite (search box)

#### Sitemap & Robots
- [ ] Создать `src/app/sitemap.ts` — dynamic sitemap
  - Homepage (all locales)
  - All categories
  - All active products
  - Static pages (about, contact, faq)
- [ ] Создать `src/app/robots.ts` — robots.txt
  - Allow: /
  - Disallow: /admin/
  - Sitemap reference

#### Meta Tags (per page)
- [ ] Homepage: "AgroElite — Аграрные удобрения и товары для сельского хозяйства"
- [ ] Catalog: "Каталог удобрений — {category name}"
- [ ] Product: "{Product name} — купить в AgroElite | цена {price} ₸"
- [ ] Cart: "Корзина — AgroElite"
- [ ] Checkout: noindex
- [ ] i18n alternate links (`hreflang`)

### 6.2 — Performance Optimization

#### Images
- [ ] Заменить emoji-placeholders на реальные фото товаров
- [ ] Использовать `next/image` с Cloudinary loader
- [ ] LQIP (blur placeholders) для всех изображений
- [ ] WebP/AVIF автоконвертация через Cloudinary
- [ ] Lazy loading для изображений ниже fold
- [ ] Responsive srcset (sizes attribute)

#### Code Optimization
- [ ] React Compiler (уже enabled в next.config)
- [ ] Dynamic imports для тяжёлых компонентов:
  - `dynamic(() => import('./ReviewsSection'))` 
  - `dynamic(() => import('./FAQSection'))`
- [ ] Bundle analysis: `@next/bundle-analyzer`
- [ ] Tree shaking verification (lucide-react imports)

#### Caching
- [ ] ISR (Incremental Static Regeneration) для:
  - Homepage: `revalidate: 300` (5 min)
  - Catalog: `revalidate: 60` (1 min)
  - Product pages: `revalidate: 300`
- [ ] API response caching headers
- [ ] Static generation для locales: `generateStaticParams()`

#### Core Web Vitals
- [ ] LCP: Hero image preload, font preload
- [ ] CLS: Explicit dimensions на все images, skeleton loaders
- [ ] INP: Event handler optimization, debounced search
- [ ] Font: `display: swap`, preconnect to Google Fonts
- [ ] Third-party: defer non-critical scripts

### 6.3 — Real Product Images

#### Generate/Source Images
- [ ] Hero banner images (1920×600, 768×400)
- [ ] Category icons/images (512×512)
- [ ] Product photos (800×800, white background)
  - NPK удобрения
  - Биостимуляторы
  - Средства защиты
  - Микроэлементы
  - И т.д.
- [ ] About/brand photos
- [ ] Favicon и логотип

#### Upload to Cloudinary
- [ ] Create Cloudinary folders: banners/, categories/, products/
- [ ] Upload all images
- [ ] Update seed data with real URLs
- [ ] Configure Cloudinary transformations

### 6.4 — Responsive Polish

#### Mobile (320-768px)
- [ ] Header: compact, hamburger menu
- [ ] Hero: single column, shorter height
- [ ] Categories: 2-column grid
- [ ] Products: 1-2 columns
- [ ] Product detail: stacked layout
- [ ] Cart: card layout (not table)
- [ ] Checkout: full-width form
- [ ] Admin: sidebar → drawer, tables → cards
- [ ] Тест на iPhone SE (320px) и iPhone 14 (390px)

#### Tablet (768-1024px)
- [ ] 2-3 column grids
- [ ] Sidebar filters → collapsible or top bar
- [ ] Admin: sidebar visible but narrow

#### Desktop (1024-2560px)
- [ ] Max-width: 1280px (7xl) container
- [ ] Large hero with two columns
- [ ] 4-column product grid
- [ ] Sidebar + content layout for catalog
- [ ] Admin: full sidebar + content

#### Touch & Interaction
- [ ] Touch targets ≥ 44px
- [ ] Swipe for carousels on mobile
- [ ] Pull-down refresh feeling
- [ ] Safe area padding (notch)

### 6.5 — Accessibility (a11y)
- [ ] ARIA labels на всех interactive elements
- [ ] Keyboard navigation: Tab, Enter, Esc
- [ ] Focus rings (visible focus states)
- [ ] Screen reader text для icon-only buttons
- [ ] Alt text для всех images
- [ ] Color contrast: WCAG AA minimum
- [ ] Skip to content link
- [ ] Role attributes для навигации

### 6.6 — Error Handling & Edge Cases
- [ ] 404 page (красивый, с навигацией)
- [ ] 500 / error page
- [ ] Loading states для всех async операций
- [ ] Empty states для всех списков
- [ ] Offline indicator (визуально)
- [ ] Form validation messages (user-friendly)
- [ ] API error handling (graceful degradation)

### 6.7 — Analytics & Monitoring (Подготовка)
- [ ] Google Analytics 4 (GA4) placeholder
- [ ] Yandex Metrika placeholder
- [ ] Event tracking structure:
  - Page views
  - Product views
  - Add to cart
  - Checkout started
  - Order completed
  - Search queries
- [ ] Error tracking (Sentry placeholder)

### 6.8 — Deployment

#### Vercel Setup
- [ ] Connect GitHub repo
- [ ] Configure environment variables:
  - DATABASE_URL (Neon/Supabase)
  - NEXTAUTH_SECRET
  - NEXTAUTH_URL
  - CLOUDINARY_*
  - RESEND_API_KEY
  - NEXT_PUBLIC_APP_URL
- [ ] Custom domain setup (если есть)
- [ ] Preview deployments для PR
- [ ] Edge config (если нужно)

#### Database Production
- [ ] Neon или Supabase PostgreSQL (free tier для начала)
- [ ] Run `prisma migrate deploy`
- [ ] Run seed script
- [ ] Backup strategy

#### CI/CD
- [ ] Build check: `next build` проходит без ошибок
- [ ] TypeScript: `tsc --noEmit` без ошибок
- [ ] ESLint: `eslint .` без ошибок
- [ ] Lighthouse CI (optional)

---

## 📁 Файлы для создания/обновления

```
src/app/sitemap.ts
src/app/robots.ts
src/app/manifest.ts                    # PWA manifest
src/app/[lang]/not-found.tsx           # (update)
src/app/error.tsx                      # Global error page
src/app/[lang]/catalog/loading.tsx     # (update)
public/images/                         # Real images
public/favicon.ico                     # (update)
public/apple-touch-icon.png
.github/workflows/ci.yml (optional)
vercel.json (if needed)
```

---

## 🧪 Финальное тестирование

### Функциональное
1. [ ] Главная страница: все секции, анимации, данные из DB
2. [ ] Каталог: фильтры, поиск, сортировка, пагинация
3. [ ] Карточка товара: фото, описание, характеристики, похожие
4. [ ] Корзина: add/remove/update, persist, totals
5. [ ] Checkout: форма, валидация, submit, confirmation
6. [ ] Admin login → dashboard → CRUD → orders → banners
7. [ ] i18n: ru/kk/en — все тексты, SEO
8. [ ] 404 и error pages

### Responsive
9. [ ] iPhone SE (320px)
10. [ ] iPhone 14 (390px)
11. [ ] iPad (768px)
12. [ ] Laptop (1366px)
13. [ ] Desktop (1920px)

### Performance
14. [ ] Lighthouse: Performance ≥ 90
15. [ ] Lighthouse: Accessibility ≥ 90
16. [ ] Lighthouse: SEO ≥ 95
17. [ ] Lighthouse: Best Practices ≥ 90
18. [ ] First paint < 1.5s
19. [ ] Bundle size check

### SEO
20. [ ] Sitemap accessible at /sitemap.xml
21. [ ] Robots.txt at /robots.txt
22. [ ] OG tags рендерятся (Facebook debugger)
23. [ ] Structured data валидна (Google Rich Results Test)

---

## 📝 Заметки

- Images: можно использовать generate_image tool или stock photos
- Lighthouse: run в incognito mode без extensions
- Deploy: первый deploy на Vercel может занять ~5 min
- Database: Neon free tier = 0.5 GB, достаточно для MVP
- Monitoring: Sentry free tier для error tracking
- Analytics: GA4 без cookies possible (basic page views)

---

## 🔮 Расширения (пост-MVP)

Архитектура подготовлена для дальнейшего масштабирования:

| Функция | Сложность | Описание |
|---------|----------|----------|
| Личный кабинет | Medium | Регистрация, история заказов, профиль |
| Отзывы | Medium | Отзывы к товарам с модерацией |
| Избранное | Easy | Wishlist с persist |
| Онлайн-оплата | Medium | Kaspi Pay, PayBox, Stripe |
| Мультиязычный admin | Easy | i18n для admin UI |
| CRM интеграция | Medium | Webhook'и при заказах |
| Доставка API | Medium | Интеграция с Kazpost, CDEK |
| Email уведомления | Easy | Resend templates |
| Push уведомления | Medium | Web push API |
| PWA | Easy | Service worker, offline |
| Блог | Medium | MDX или DB-based |
| Chat widget | Easy | Tawk.to или свой |
| A/B тесты | Medium | Feature flags |
| Advanced analytics | Hard | Custom dashboard с графиками |
