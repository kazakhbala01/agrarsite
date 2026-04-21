# Stage 2: Storefront — Каталог, карточка товара, поиск, фильтры

> **Цель:** Создать полноценный каталог товаров с фильтрацией, поиском, сортировкой и детальной карточкой товара.

> **Зависимости:** Stage 1 (Foundation) должен быть завершён.

---

## ✅ Checklist

### 2.1 — Catalog Page (`/[lang]/catalog`)
- [ ] Создать `src/app/[lang]/catalog/page.tsx`
- [ ] Server component с загрузкой товаров из Prisma
- [ ] Параметры URL для фильтров: `?category=`, `?search=`, `?sort=`, `?minPrice=`, `?maxPrice=`, `?inStock=`, `?page=`
- [ ] SEO metadata (dynamic title based on category/search)
- [ ] Breadcrumbs

### 2.2 — Sidebar фильтры
- [ ] Создать `src/components/store/catalog/CatalogFilters.tsx`
- [ ] Фильтр по категории (чекбоксы, tree view для подкатегорий)
- [ ] Фильтр по цене (range slider или два инпута min/max)
- [ ] Фильтр по наличию (toggle)
- [ ] Фильтр по бренду (чекбоксы)
- [ ] Фильтр по бейджу (Популярное, Новинка, Скидка)
- [ ] Кнопка "Сбросить фильтры"
- [ ] Мобильная версия — Drawer (slide-in)
- [ ] URL-синхронизация всех фильтров

### 2.3 — Search
- [ ] Создать `src/components/store/catalog/CatalogSearch.tsx`
- [ ] Input с debounce (300ms)
- [ ] Поиск по названию, описанию, SKU, бренду
- [ ] Автокомплит / suggestions (визуально)
- [ ] URL-синхронизация `?search=`
- [ ] Highlight matching text в результатах
- [ ] "Ничего не найдено" state

### 2.4 — Product Grid
- [ ] Создать `src/components/store/catalog/ProductGrid.tsx`
- [ ] Переключение вид: Grid (3-4 колонки) / List
- [ ] Сортировка: По умолчанию, Цена ↑, Цена ↓, Новинки, Популярные, Рейтинг
- [ ] Product card (переделать из ProductsSection но standalone)
- [ ] Badges: "Популярно", "Новинка", "Скидка -X%", "Хит продаж"
- [ ] Статус: В наличии / Под заказ / Нет в наличии
- [ ] Quick "Add to cart" button
- [ ] Hover эффекты (image zoom, action buttons)
- [ ] Skeleton loading state
- [ ] Empty state ("Товары не найдены")

### 2.5 — Pagination
- [ ] Создать `src/components/store/catalog/Pagination.tsx`
- [ ] Server-side pagination (12 товаров на страницу)
- [ ] Номера страниц + prev/next
- [ ] URL синхронизация `?page=`
- [ ] Отображение "Показано X-Y из Z товаров"

### 2.6 — Product Detail Page (`/[lang]/catalog/[slug]`)
- [ ] Создать `src/app/[lang]/catalog/[slug]/page.tsx`
- [ ] Server component с загрузкой из Prisma по slug
- [ ] Dynamic metadata (OG tags, title, description)
- [ ] Breadcrumbs (Главная → Категория → Товар)

### 2.7 — Product Detail Components
- [ ] **Product Gallery** (`src/components/store/product/ProductGallery.tsx`)
  - Главное фото + миниатюры
  - Zoom on hover / lightbox
  - Swipe on mobile
  - Placeholder если нет фото

- [ ] **Product Info** (`src/components/store/product/ProductInfo.tsx`)
  - Название, бренд, SKU
  - Цена (с зачеркнутой старой ценой и % скидки)
  - Рейтинг (звёзды + количество отзывов)
  - Статус наличия (зеленый/желтый/красный)
  - Краткое описание

- [ ] **Add to Cart Block** (`src/components/store/product/AddToCartBlock.tsx`)
  - Количество (- / число / +)
  - Кнопка "Добавить в корзину" (большая, заметная)
  - Кнопка "Купить в 1 клик"
  - Анимация при добавлении

- [ ] **Product Tabs** (`src/components/store/product/ProductTabs.tsx`)
  - Вкладка "Описание" (full HTML description)
  - Вкладка "Характеристики" (таблица атрибутов)
  - Вкладка "Доставка и оплата"
  - Animated tab switching

- [ ] **Related Products** (`src/components/store/product/RelatedProducts.tsx`)
  - Carousel с товарами из той же категории
  - 4-6 товаров, swipeable on mobile
  - "Похожие товары" heading

### 2.8 — API Routes
- [ ] `src/app/api/products/route.ts` — GET (list with filters, pagination, search)
- [ ] `src/app/api/products/[id]/route.ts` — GET (single product)
- [ ] `src/app/api/categories/route.ts` — GET (list categories)

### 2.9 — i18n обновления
- [ ] Добавить ключи в ru.json / kk.json / en.json:
  - catalog.*, product.*, filters.*, pagination.*
- [ ] Функция `getLocalizedField(item, field, lang)` для получения нужного языка

---

## 📁 Файлы для создания

```
src/app/[lang]/catalog/page.tsx
src/app/[lang]/catalog/[slug]/page.tsx
src/app/[lang]/catalog/loading.tsx           # Skeleton loader
src/components/store/catalog/CatalogFilters.tsx
src/components/store/catalog/CatalogSearch.tsx
src/components/store/catalog/ProductGrid.tsx
src/components/store/catalog/ProductCard.tsx
src/components/store/catalog/Pagination.tsx
src/components/store/catalog/SortSelect.tsx
src/components/store/catalog/ViewToggle.tsx
src/components/store/catalog/ActiveFilters.tsx
src/components/store/product/ProductGallery.tsx
src/components/store/product/ProductInfo.tsx
src/components/store/product/AddToCartBlock.tsx
src/components/store/product/ProductTabs.tsx
src/components/store/product/RelatedProducts.tsx
src/components/store/common/Breadcrumbs.tsx
src/components/store/common/Badge.tsx
src/components/store/common/EmptyState.tsx
src/app/api/products/route.ts
src/app/api/products/[id]/route.ts
src/app/api/categories/route.ts
```

---

## 💻 Ключевые паттерны кода

### Загрузка товаров с фильтрами (Server Component)
```typescript
// src/app/[lang]/catalog/page.tsx
interface CatalogSearchParams {
  category?: string;
  search?: string;
  sort?: string;
  minPrice?: string;
  maxPrice?: string;
  inStock?: string;
  page?: string;
}

export default async function CatalogPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<CatalogSearchParams>;
}) {
  const { lang } = await params;
  const filters = await searchParams;
  
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      ...(filters.category && { category: { slug: filters.category } }),
      ...(filters.search && {
        OR: [
          { nameRu: { contains: filters.search, mode: 'insensitive' } },
          { nameKk: { contains: filters.search, mode: 'insensitive' } },
          { nameEn: { contains: filters.search, mode: 'insensitive' } },
          { sku: { contains: filters.search, mode: 'insensitive' } },
        ],
      }),
      ...(filters.minPrice && { price: { gte: Number(filters.minPrice) } }),
      ...(filters.maxPrice && { price: { lte: Number(filters.maxPrice) } }),
      ...(filters.inStock === 'true' && { stock: { gt: 0 } }),
    },
    include: {
      category: true,
      images: { orderBy: { sortOrder: 'asc' }, take: 1 },
    },
    orderBy: getSortOrder(filters.sort),
    skip: ((Number(filters.page) || 1) - 1) * 12,
    take: 12,
  });
  // ...
}
```

### Cart Store (Zustand + localStorage)
```typescript
// src/stores/cart-store.ts
interface CartItem {
  productId: string;
  name: string;
  price: number;
  oldPrice?: number;
  image?: string;
  quantity: number;
  stock: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}
```

---

## 🧪 Тестирование Stage 2

1. `/ru/catalog` — отображает список товаров
2. Фильтр по категории — товары фильтруются
3. Поиск по названию — находит товары
4. Сортировка по цене — работает в обоих направлениях
5. Пагинация — переключается между страницами
6. `/ru/catalog/[slug]` — карточка товара отображается полностью
7. "Добавить в корзину" — товар добавляется, counter в header растёт
8. Мобильный вид — фильтры в drawer, карточки в 1-2 колонки
9. Переключение языка — тексты меняются
10. URL обновляется при фильтрации (shareable URLs)

---

## 📝 Заметки

- Фильтрация и поиск — server-side через searchParams
- Cart state — client-side Zustand с persist в localStorage
- Product images — пока emoji/placeholders, реальные фото на Stage 6
- Related products — простой запрос по categoryId, exclude current
- Breadcrumbs reusable — используются и в каталоге и в карточке
