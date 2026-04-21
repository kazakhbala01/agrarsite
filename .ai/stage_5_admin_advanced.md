# Stage 5: Admin Advanced — Заказы, баннеры, акции, расширенные функции

> **Цель:** Добавить управление заказами, баннерами, акциями/скидками и расширенную аналитику в админ-панель.

> **Зависимости:** Stage 4 (Admin Panel) должен быть завершён.

---

## ✅ Checklist

### 5.1 — Orders Management (`/admin/orders`)

#### Orders List
- [ ] Создать `src/app/admin/orders/page.tsx`
- [ ] Создать `src/components/admin/orders/OrdersTable.tsx`
  - Columns: #Номер, Дата, Покупатель, Телефон, Товаров, Сумма, Статус, Действия
  - Фильтры: по статусу, по дате (от-до), по сумме
  - Search: по номеру заказа, имени, телефону
  - Сортировка: по дате, по сумме
  - Pagination
  - Status badges с цветами:
    - 🟡 Новый (new) — amber
    - 🔵 Подтверждён (confirmed) — blue
    - 🟣 В обработке (processing) — purple
    - 🟠 Отправлен (shipped) — orange
    - 🟢 Доставлен (delivered) — green
    - 🔴 Отменён (cancelled) — red

#### Order Detail Page
- [ ] Создать `src/app/admin/orders/[id]/page.tsx`
- [ ] Создать `src/components/admin/orders/OrderDetail.tsx`
  - **Заголовок:** Номер заказа, дата, текущий статус
  - **Изменение статуса:** Dropdown + кнопка "Изменить"
  - **Таймлайн статусов:** Визуальная история (created → confirmed → shipped → delivered)
  - **Товары:** Таблица (фото, название, qty, цена, итого)
  - **Суммы:** Подытог, доставка, скидка, итого
  - **Клиент:** ФИО, телефон, email
  - **Доставка:** Метод, адрес, город, примечание
  - **Оплата:** Метод, статус оплаты
  - **Заметки администратора:** Textarea для внутренних заметок
  - **Кнопки:** Печать, Отменить заказ

#### Status Change
- [ ] API: `PUT /api/admin/orders/[id]/status` — изменить статус
- [ ] Валидация transitions:
  - new → confirmed / cancelled
  - confirmed → processing / cancelled
  - processing → shipped / cancelled
  - shipped → delivered
  - delivered → (final)
  - cancelled → (final)
- [ ] Timestamp каждого изменения статуса

### 5.2 — Orders API (Admin)
- [ ] `src/app/api/admin/orders/route.ts` — GET (list + filters)
- [ ] `src/app/api/admin/orders/[id]/route.ts` — GET, PUT
- [ ] `src/app/api/admin/orders/[id]/status/route.ts` — PUT

### 5.3 — Banners Management (`/admin/banners`)

#### Banners List
- [ ] Создать `src/app/admin/banners/page.tsx`
- [ ] Создать `src/components/admin/banners/BannersGrid.tsx`
  - Grid view с preview баннеров
  - Drag & drop для изменения порядка
  - Active/Inactive toggle
  - Actions: Edit, Delete
  - Preview кнопка (открывает баннер на весь экран)

#### Create/Edit Banner
- [ ] Создать `src/app/admin/banners/new/page.tsx`
- [ ] Создать `src/app/admin/banners/[id]/edit/page.tsx`
- [ ] Создать `src/components/admin/banners/BannerForm.tsx`
  - Заголовок (RU/KK/EN)
  - Подзаголовок (RU/KK/EN)
  - Текст кнопки (RU/KK/EN)
  - Ссылка (href)
  - Изображение Desktop (upload) — 1920×600
  - Изображение Mobile (upload) — 768×400
  - Позиция: Hero / Каталог / Сайдбар
  - Порядок сортировки
  - Активен: Toggle
  - Дата начала / окончания
  - Live preview

### 5.4 — Banners API
- [ ] `src/app/api/admin/banners/route.ts` — GET, POST
- [ ] `src/app/api/admin/banners/[id]/route.ts` — GET, PUT, DELETE
- [ ] `src/app/api/admin/banners/reorder/route.ts` — PUT
- [ ] Public API: `src/app/api/banners/route.ts` — GET active banners

### 5.5 — Обновить HeroSection
- [ ] Загружать баннеры из API/DB вместо hardcoded
- [ ] Carousel из нескольких баннеров (auto-play)
- [ ] Кнопки навигации (dots/arrows)
- [ ] Responsive images (desktop/mobile)

### 5.6 — Promotions & Discounts (`/admin/promotions`)

#### Promotions List
- [ ] Создать `src/app/admin/promotions/page.tsx`
- [ ] Создать `src/components/admin/promotions/PromotionsTable.tsx`
  - Columns: Название, Тип, Значение, Период, Товаров, Статус
  - Фильтры: активные, завершённые, предстоящие
  - Actions: Edit, Delete, Toggle

#### Create/Edit Promotion
- [ ] Создать `src/app/admin/promotions/new/page.tsx`
- [ ] Создать `src/app/admin/promotions/[id]/edit/page.tsx`
- [ ] Создать `src/components/admin/promotions/PromotionForm.tsx`
  - Название (RU/KK/EN)
  - Описание
  - Тип: Процент / Фиксированная сумма / Бесплатная доставка
  - Значение скидки
  - Мин. сумма заказа
  - Привязка товаров: Multiselect с поиском
  - Дата начала / окончания
  - Toggle: Активна

### 5.7 — Promotions API
- [ ] `src/app/api/admin/promotions/route.ts` — GET, POST
- [ ] `src/app/api/admin/promotions/[id]/route.ts` — GET, PUT, DELETE

### 5.8 — Product Badges & Featured Management
- [ ] В `/admin/dashboard` добавить секцию "Управление главной"
  - Drag & drop для выбора featured товаров
  - Quick toggle badges (Популярное, Новинка, Хит)
  - Или отдельная страница `/admin/homepage`
- [ ] Обновить ProductsSection на главной — загружать featured из DB

### 5.9 — Admin Settings (`/admin/settings`)
- [ ] Создать `src/app/admin/settings/page.tsx`
- [ ] Создать `src/components/admin/settings/SettingsPage.tsx`
  - **Общие:** Название сайта, описание, контакты
  - **Доставка:** Стоимость доставки, порог бесплатной доставки
  - **Валюта и регион:** Валюта, формат цены
  - **SEO:** Default meta title/description
  - **Социальные сети:** Ссылки WhatsApp, Telegram, Instagram
  - Все данные хранятся в env или в отдельной Settings таблице

### 5.10 — Dashboard Analytics
- [ ] Обновить Dashboard:
  - График заказов за последние 7/30 дней (bar chart)
  - Выручка по дням (line chart)
  - Топ категорий по продажам (pie chart)
  - Можно использовать простые CSS charts или recharts

---

## 📁 Файлы для создания

```
src/app/admin/orders/page.tsx
src/app/admin/orders/[id]/page.tsx
src/app/admin/banners/page.tsx
src/app/admin/banners/new/page.tsx
src/app/admin/banners/[id]/edit/page.tsx
src/app/admin/promotions/page.tsx
src/app/admin/promotions/new/page.tsx
src/app/admin/promotions/[id]/edit/page.tsx
src/app/admin/settings/page.tsx
src/components/admin/orders/OrdersTable.tsx
src/components/admin/orders/OrderDetail.tsx
src/components/admin/orders/StatusTimeline.tsx
src/components/admin/orders/StatusBadge.tsx
src/components/admin/banners/BannersGrid.tsx
src/components/admin/banners/BannerForm.tsx
src/components/admin/promotions/PromotionsTable.tsx
src/components/admin/promotions/PromotionForm.tsx
src/components/admin/settings/SettingsPage.tsx
src/components/admin/dashboard/OrdersChart.tsx
src/components/admin/dashboard/RevenueChart.tsx
src/app/api/admin/orders/route.ts
src/app/api/admin/orders/[id]/route.ts
src/app/api/admin/orders/[id]/status/route.ts
src/app/api/admin/banners/route.ts
src/app/api/admin/banners/[id]/route.ts
src/app/api/admin/banners/reorder/route.ts
src/app/api/admin/promotions/route.ts
src/app/api/admin/promotions/[id]/route.ts
src/app/api/banners/route.ts
```

---

## 💻 Ключевые паттерны

### Order Status Transitions
```typescript
const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  new: ['confirmed', 'cancelled'],
  confirmed: ['processing', 'cancelled'],
  processing: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
};

function canTransition(from: string, to: string): boolean {
  return ALLOWED_TRANSITIONS[from]?.includes(to) ?? false;
}
```

### Admin API Auth Guard
```typescript
// src/lib/auth-guard.ts
import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function requireAdmin() {
  const session = await auth();
  if (!session?.user?.role || !['admin', 'super_admin'].includes(session.user.role)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return null; // authorized
}
```

### Banner Carousel Logic
```typescript
// Auto-play with pause on hover
const [current, setCurrent] = useState(0);
const [isPaused, setIsPaused] = useState(false);

useEffect(() => {
  if (isPaused || banners.length <= 1) return;
  const interval = setInterval(() => {
    setCurrent((prev) => (prev + 1) % banners.length);
  }, 5000);
  return () => clearInterval(interval);
}, [isPaused, banners.length]);
```

---

## 🧪 Тестирование Stage 5

1. `/admin/orders` — список заказов отображается
2. Открыть заказ → все детали видны
3. Изменить статус → обновляется, timeline показывает историю
4. Невалидный transition → ошибка
5. `/admin/banners` — управление баннерами
6. Создать баннер → preview → save
7. Hero на главной показывает баннеры из DB
8. `/admin/promotions` — управление акциями
9. Создать акцию → привязать товары → активировать
10. Dashboard: графики и KPI обновляются
11. Settings: изменить контакты → Footer обновляется
12. Mobile: все админ-страницы адаптивны

---

## 📝 Заметки

- Order status history: можно добавить отдельную таблицу OrderStatusHistory
- Charts: начать с CSS-based bar charts, потом recharts если нужно
- Banners: если нет Cloudinary — можно хранить URL от любого CDN
- Промокоды (promo codes) — расширение Promotion модели, можно добавить позже
- Settings: для MVP хватит env vars, Settings таблица — расширение позже
- Email notifications при изменении статуса заказа — после Stage 6
