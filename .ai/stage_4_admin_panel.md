# Stage 4: Admin Panel — Авторизация, дашборд, CRUD товаров и категорий

> **Цель:** Создать полноценную админ-панель с авторизацией, дашбордом, управлением товарами и категориями.

> **Зависимости:** Stage 3 (Cart & Checkout) должен быть завершён.

---

## ✅ Checklist

### 4.1 — Admin Auth (NextAuth v5)
- [ ] Установить `next-auth@5 @auth/prisma-adapter bcryptjs`
- [ ] Создать `src/lib/auth.ts` — NextAuth config
  - Credentials provider (email + password)
  - Prisma adapter для session (или JWT strategy)
  - Custom pages: `/admin/login`
  - Session callback: добавить role
- [ ] Создать `src/app/api/auth/[...nextauth]/route.ts`
- [ ] Создать middleware `src/middleware.ts`:
  - Protect `/admin/*` routes (кроме `/admin/login`)
  - Redirect неавторизованных на `/admin/login`
- [ ] Seed admin user в `prisma/seed.ts`:
  - email: `admin@agroelite.kz`
  - password: `admin123` (bcrypt hashed)

### 4.2 — Admin Login Page
- [ ] Создать `src/app/admin/login/page.tsx`
- [ ] Создать `src/components/admin/auth/LoginForm.tsx`
  - Email input
  - Password input (с toggle показать/скрыть)
  - "Войти" кнопка
  - Логотип AgroElite
  - Error message при неверных данных
  - Loading state
  - Redirect на `/admin/dashboard` после успешного входа
  - Запомнить меня (optional)
- [ ] Дизайн: минималистичный, центрированный, dark theme

### 4.3 — Admin Layout
- [ ] Создать `src/app/admin/layout.tsx`
- [ ] Создать `src/components/admin/layout/AdminSidebar.tsx`
  - Логотип
  - Навигация:
    - 📊 Дашборд
    - 📦 Товары
    - 📂 Категории
    - 🛒 Заказы
    - 🎯 Баннеры
    - 🏷️ Акции
    - ⚙️ Настройки
  - Active state для текущей страницы
  - Collapse на mobile (hamburger)
  - User info + Выйти (bottom)

- [ ] Создать `src/components/admin/layout/AdminTopbar.tsx`
  - Breadcrumbs
  - Search (global)
  - Notifications bell (визуально)
  - Admin avatar + dropdown (profile, logout)

- [ ] Создать `src/components/admin/layout/AdminMobileNav.tsx`
  - Slide-in drawer для мобильных устройств
  - Те же пункты что в sidebar

### 4.4 — Dashboard (`/admin/dashboard`)
- [ ] Создать `src/app/admin/dashboard/page.tsx`
- [ ] Создать `src/components/admin/dashboard/DashboardPage.tsx`

#### KPI Cards (верхняя полоса)
- [ ] `src/components/admin/dashboard/StatsCards.tsx`
  - Заказов сегодня (count)
  - Выручка сегодня (сумма)
  - Товаров в каталоге (count)
  - Товаров в наличии / нет в наличии
  - Каждая карточка: иконка, значение, label, % change (визуально)

#### Recent Orders
- [ ] `src/components/admin/dashboard/RecentOrders.tsx`
  - Таблица последних 10 заказов
  - Columns: #, Дата, Покупатель, Сумма, Статус
  - Status badge (цветной)
  - Click → переход на заказ

#### Popular Products
- [ ] `src/components/admin/dashboard/PopularProducts.tsx`
  - Топ 5 товаров по заказам
  - Image, Name, Orders count, Revenue

#### Low Stock Alert
- [ ] `src/components/admin/dashboard/LowStockAlert.tsx`
  - Товары с stock ≤ lowStockAlert
  - Warning badges
  - Quick link для редактирования

### 4.5 — Products CRUD (`/admin/products`)

#### Products List Page
- [ ] Создать `src/app/admin/products/page.tsx`
- [ ] Создать `src/components/admin/products/ProductsTable.tsx`
  - Таблица с колонками: Фото, Название, SKU, Категория, Цена, Остаток, Статус, Действия
  - Сортировка по каждой колонке
  - Фильтры: By category, By stock status, Search
  - Pagination (20 per page)
  - Bulk actions: activate/deactivate, delete
  - Actions per row: Edit, Duplicate, Delete
  - Row click → edit page

#### Create/Edit Product Page
- [ ] Создать `src/app/admin/products/new/page.tsx`
- [ ] Создать `src/app/admin/products/[id]/edit/page.tsx`
- [ ] Создать `src/components/admin/products/ProductForm.tsx`

Форма с вкладками:
- **Основное:**
  - Название (RU/KK/EN — tabs для языков)
  - Slug (auto-generate из названия)
  - SKU (manual input)
  - Категория (select с поиском)
  - Бренд
  - Производитель
  - Страна

- **Описание:**
  - Краткое описание (RU/KK/EN)
  - Полное описание (RU/KK/EN) — Textarea (потом можно добавить WYSIWYG)

- **Цена и наличие:**
  - Цена
  - Старая цена (для скидки)
  - Себестоимость
  - Валюта
  - Остаток (stock)
  - Порог уведомления (lowStockAlert)
  - Единица измерения (шт/кг/л/т)
  - Вес, Объём

- **Медиа:**
  - Upload фото (drag & drop zone)
  - Multiple images, sortable
  - Preview + delete
  - Cloudinary upload

- **Характеристики:**
  - Dynamic list: key + value (RU/KK/EN)
  - Add/remove характеристик
  - Sortable

- **Бейджи и видимость:**
  - Checkboxes: Популярное, Новинка, Скидка, Хит продаж
  - Toggle: Активен / Неактивен
  - Toggle: Показать на главной (Featured)

- **SEO:**
  - Meta title (RU/KK/EN)
  - Meta description (RU/KK/EN)

- [ ] Валидация формы (Zod)
- [ ] Save button (loading state)
- [ ] "Сохранить и продолжить" / "Сохранить и закрыть"
- [ ] Unsaved changes warning

#### Delete Product
- [ ] Confirmation modal
- [ ] Soft-delete или hard delete
- [ ] Check: нельзя удалить если есть заказы

### 4.6 — Products API (Admin)
- [ ] `src/app/api/admin/products/route.ts` — GET (list), POST (create)
- [ ] `src/app/api/admin/products/[id]/route.ts` — GET, PUT, DELETE
- [ ] `src/app/api/admin/products/[id]/duplicate/route.ts` — POST
- [ ] Auth middleware на все admin API routes

### 4.7 — Categories CRUD (`/admin/categories`)

#### Categories List Page
- [ ] Создать `src/app/admin/categories/page.tsx`
- [ ] Создать `src/components/admin/categories/CategoriesTable.tsx`
  - Tree view с подкатегориями (indent)
  - Columns: Иконка, Название, Slug, Кол-во товаров, Порядок, Статус
  - Drag & drop для изменения порядка
  - Actions: Edit, Delete

#### Create/Edit Category
- [ ] Создать `src/app/admin/categories/new/page.tsx`
- [ ] Создать `src/app/admin/categories/[id]/edit/page.tsx`
- [ ] Создать `src/components/admin/categories/CategoryForm.tsx`
  - Название (RU/KK/EN)
  - Slug (auto)
  - Описание (RU/KK/EN)
  - Иконка (select из Lucide icons)
  - Изображение (upload)
  - Родительская категория (select)
  - Порядок сортировки
  - Toggle: Активна

### 4.8 — Categories API (Admin)
- [ ] `src/app/api/admin/categories/route.ts` — GET, POST
- [ ] `src/app/api/admin/categories/[id]/route.ts` — GET, PUT, DELETE
- [ ] `src/app/api/admin/categories/reorder/route.ts` — PUT

### 4.9 — Image Upload
- [ ] Создать `src/lib/cloudinary.ts` — upload helper
- [ ] Создать `src/app/api/upload/route.ts` — POST (multipart form data)
- [ ] Создать `src/components/admin/common/ImageUpload.tsx`
  - Drag & drop zone
  - File input fallback
  - Preview with remove
  - Upload progress bar
  - Multiple files support
  - Max file size check (5MB)
  - Format check (jpg, png, webp)
- [ ] Cloudinary config: auto-resize, webp conversion, CDN

### 4.10 — Admin UI Components
- [ ] `src/components/admin/common/DataTable.tsx` — Reusable table
- [ ] `src/components/admin/common/SearchInput.tsx` — Search with debounce
- [ ] `src/components/admin/common/StatusBadge.tsx` — Color-coded badges
- [ ] `src/components/admin/common/ConfirmModal.tsx` — Delete confirmation
- [ ] `src/components/admin/common/FormField.tsx` — Labeled input wrapper
- [ ] `src/components/admin/common/LocaleTabs.tsx` — RU/KK/EN tabbed input
- [ ] `src/components/admin/common/EmptyState.tsx` — "No items" placeholder

---

## 📁 Файлы для создания

```
src/lib/auth.ts
src/middleware.ts
src/app/api/auth/[...nextauth]/route.ts
src/app/admin/login/page.tsx
src/app/admin/layout.tsx
src/app/admin/dashboard/page.tsx
src/app/admin/products/page.tsx
src/app/admin/products/new/page.tsx
src/app/admin/products/[id]/edit/page.tsx
src/app/admin/categories/page.tsx
src/app/admin/categories/new/page.tsx
src/app/admin/categories/[id]/edit/page.tsx
src/components/admin/auth/LoginForm.tsx
src/components/admin/layout/AdminSidebar.tsx
src/components/admin/layout/AdminTopbar.tsx
src/components/admin/layout/AdminMobileNav.tsx
src/components/admin/dashboard/DashboardPage.tsx
src/components/admin/dashboard/StatsCards.tsx
src/components/admin/dashboard/RecentOrders.tsx
src/components/admin/dashboard/PopularProducts.tsx
src/components/admin/dashboard/LowStockAlert.tsx
src/components/admin/products/ProductsTable.tsx
src/components/admin/products/ProductForm.tsx
src/components/admin/categories/CategoriesTable.tsx
src/components/admin/categories/CategoryForm.tsx
src/components/admin/common/DataTable.tsx
src/components/admin/common/ImageUpload.tsx
src/components/admin/common/SearchInput.tsx
src/components/admin/common/StatusBadge.tsx
src/components/admin/common/ConfirmModal.tsx
src/components/admin/common/FormField.tsx
src/components/admin/common/LocaleTabs.tsx
src/components/admin/common/EmptyState.tsx
src/lib/cloudinary.ts
src/app/api/admin/products/route.ts
src/app/api/admin/products/[id]/route.ts
src/app/api/admin/categories/route.ts
src/app/api/admin/categories/[id]/route.ts
src/app/api/upload/route.ts
```

---

## 🎨 Admin UI Design Guidelines

### Цветовая схема
- Background: `slate-50` (light gray)
- Sidebar: `slate-900` (dark) или `white` с бордером
- Cards: `white` с `shadow-sm`
- Primary actions: `primary-600` (green)
- Danger: `red-500`
- Warning: `amber-500`
- Info: `blue-500`

### Типографика
- Заголовки: Inter 600-700
- Body: Inter 400-500
- Table data: Inter 400, 14px
- Monospace для SKU, Order numbers

### Компоненты
- Все таблицы: hover row highlight, sticky header
- Формы: clear labels, helper text, error states
- Modals: centered, backdrop blur, ESC to close
- Buttons: loading spinners, disabled states
- Sidebar: 240px width, collapsible to 64px (icons only)

---

## 🧪 Тестирование Stage 4

1. `/admin/login` — открывается форма входа
2. Ввести `admin@agroelite.kz` / `admin123` → вход
3. Dashboard показывает KPI карточки
4. `/admin/products` — таблица товаров
5. Создать новый товар → заполнить все поля → Save → товар появляется
6. Редактировать товар → изменить цену → Save → обновлено
7. Удалить товар → confirmation → удалён
8. `/admin/categories` — список категорий
9. Создать/редактировать категорию
10. Upload изображения → Cloudinary → preview
11. Неавторизованный доступ → redirect на login
12. Mobile: sidebar → drawer, таблицы → responsive

---

## 📝 Заметки

- NextAuth v5 использует `auth()` вместо `getServerSession()`
- Middleware защищает все `/admin/*` routes кроме login
- Admin API routes проверяют сессию через `auth()`
- Product form — сложная форма, разбить на вкладки (tabs)
- Cloudinary: можно начать без него — хранить URL в input, upload добавить позже
- Duplicate product — копирует все данные, очищает slug и SKU
- Categories tree — пока рекурсивный список, drag & drop позже (Stage 5)
