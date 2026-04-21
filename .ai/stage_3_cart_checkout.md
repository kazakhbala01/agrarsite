# Stage 3: Cart & Checkout — Корзина, оформление заказа, подтверждение

> **Цель:** Реализовать полноценную корзину покупок, страницу оформления заказа и подтверждение заказа.

> **Зависимости:** Stage 2 (Storefront) должен быть завершён.

---

## ✅ Checklist

### 3.1 — Cart Store (Zustand)
- [ ] Создать/доработать `src/stores/cart-store.ts`
- [ ] Actions:
  - `addItem(product)` — добавить товар (если уже есть — увеличить qty)
  - `removeItem(productId)` — удалить товар
  - `updateQuantity(productId, qty)` — изменить количество
  - `clearCart()` — очистить корзину
  - `getSubtotal()` — сумма без доставки
  - `getTotalItems()` — общее кол-во единиц
  - `getItemCount()` — кол-во уникальных позиций
- [ ] Persist в localStorage (Zustand persist middleware)
- [ ] Проверка на максимальный stock при добавлении
- [ ] Toast-уведомления при добавлении/удалении

### 3.2 — Cart Badge в Header
- [ ] Обновить Header: показать кол-во товаров из cart store
- [ ] Анимация badge при добавлении (bounce/scale)
- [ ] Показывать 0 или скрывать если пусто

### 3.3 — Mini Cart (Dropdown)
- [ ] Создать `src/components/store/cart/MiniCart.tsx`
- [ ] Dropdown при hover/click на иконку корзины в header
- [ ] Список первых 3-4 товаров (фото, название, qty, цена)
- [ ] Итого
- [ ] Кнопки "Корзина" и "Оформить заказ"
- [ ] Empty state если пусто
- [ ] AnimatePresence для входа/выхода

### 3.4 — Cart Page (`/[lang]/cart`)
- [ ] Создать `src/app/[lang]/cart/page.tsx`
- [ ] Создать `src/components/store/cart/CartPage.tsx` (client component)

#### Cart Items List
- [ ] `src/components/store/cart/CartItemRow.tsx`
  - Фото товара (thumbnail)
  - Название (ссылка на товар)
  - Цена за единицу
  - Количество (- / input / +)
  - Итого за позицию
  - Кнопка удалить (с подтверждением или undo)
  - Мобильная версия: card layout вместо таблицы

#### Cart Summary
- [ ] `src/components/store/cart/CartSummary.tsx`
  - Подытог
  - Доставка (расчёт или "бесплатно от 50 000 ₸")
  - Скидка (если есть промокод)
  - **Итого** (крупно, bold)
  - Input промокод (визуально, функционал — Stage 5)
  - Кнопка "Оформить заказ" (крупная, primary)
  - Кнопка "Продолжить покупки" (secondary)

#### Empty Cart
- [ ] `src/components/store/cart/EmptyCart.tsx`
  - Красивая иллюстрация/иконка
  - Текст "Корзина пуста"
  - Кнопка "Перейти в каталог"

### 3.5 — Checkout Page (`/[lang]/checkout`)
- [ ] Создать `src/app/[lang]/checkout/page.tsx`
- [ ] Создать `src/components/store/checkout/CheckoutPage.tsx` (client component)
- [ ] Redirect на cart если корзина пуста

#### Checkout Form
- [ ] `src/components/store/checkout/CheckoutForm.tsx`
- [ ] **Шаг 1: Контактные данные**
  - Имя (required)
  - Телефон (required, маска +7 (XXX) XXX-XX-XX)
  - Email (optional)
- [ ] **Шаг 2: Доставка**
  - Radio: Самовывоз / Курьер / Почта
  - Если курьер/почта: город + адрес
  - Примечание к заказу (textarea)
- [ ] **Шаг 3: Оплата**
  - Radio: Наличные / Перевод на карту / При получении
- [ ] Валидация (Zod + controlled form)
- [ ] Error states для каждого поля

#### Order Summary (Checkout Sidebar)
- [ ] `src/components/store/checkout/OrderSummary.tsx`
  - Compact список товаров
  - Подытог, доставка, итого
  - Sticky на desktop
  - Collapsible на mobile

#### Submit
- [ ] Кнопка "Подтвердить заказ"
- [ ] Loading state при отправке
- [ ] Вызов API `/api/orders` POST
- [ ] При успехе: clearCart + redirect на `/[lang]/order/[orderNumber]`

### 3.6 — Order API
- [ ] `src/app/api/orders/route.ts`
  - POST: Создать заказ
    - Validate body (Zod)
    - Сгенерировать orderNumber (AG-YYYYMMDD-NNN)
    - Создать Order + OrderItems в Prisma
    - Уменьшить stock товаров
    - Return { orderNumber, orderId }
  - Проверка stock перед созданием (если товар закончился — error)

### 3.7 — Order Confirmation Page (`/[lang]/order/[orderNumber]`)
- [ ] Создать `src/app/[lang]/order/[orderNumber]/page.tsx`
- [ ] Создать `src/components/store/checkout/OrderConfirmation.tsx`
  - ✅ Иконка успеха с анимацией
  - Номер заказа (крупно)
  - Статус: "Заказ принят"
  - Детали заказа (товары, суммы)
  - Контактные данные, адрес
  - Информация что делать дальше
  - Кнопка "Вернуться на главную"
  - Кнопка "Продолжить покупки"
  - WhatsApp кнопка "Связаться с менеджером"

### 3.8 — Toast Notifications
- [ ] Создать `src/components/ui/Toast.tsx`
- [ ] Система toast-уведомлений (Zustand store)
  - "Товар добавлен в корзину" (с кнопкой "Перейти")
  - "Товар удалён из корзины"
  - "Заказ успешно оформлен"
  - Error toasts
- [ ] Auto-dismiss через 3-5 секунд
- [ ] Стек из нескольких toasts (bottom-right)
- [ ] Animate enter/exit

### 3.9 — i18n обновления
- [ ] Добавить ключи: cart.*, checkout.*, order.*, toast.*

---

## 📁 Файлы для создания

```
src/stores/cart-store.ts              # (обновить/создать)
src/stores/toast-store.ts
src/app/[lang]/cart/page.tsx
src/app/[lang]/checkout/page.tsx
src/app/[lang]/order/[orderNumber]/page.tsx
src/components/store/cart/MiniCart.tsx
src/components/store/cart/CartPage.tsx
src/components/store/cart/CartItemRow.tsx
src/components/store/cart/CartSummary.tsx
src/components/store/cart/EmptyCart.tsx
src/components/store/checkout/CheckoutPage.tsx
src/components/store/checkout/CheckoutForm.tsx
src/components/store/checkout/OrderSummary.tsx
src/components/store/checkout/OrderConfirmation.tsx
src/components/ui/Toast.tsx
src/components/ui/ToastContainer.tsx
src/app/api/orders/route.ts
```

---

## 💻 Ключевые паттерны

### Cart Store with Persistence
```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product) => set((state) => {
        const existing = state.items.find(i => i.productId === product.productId);
        if (existing) {
          return {
            items: state.items.map(i =>
              i.productId === product.productId
                ? { ...i, quantity: Math.min(i.quantity + 1, i.stock) }
                : i
            ),
          };
        }
        return { items: [...state.items, { ...product, quantity: 1 }] };
      }),

      removeItem: (productId) => set((state) => ({
        items: state.items.filter(i => i.productId !== productId),
      })),

      updateQuantity: (productId, quantity) => set((state) => ({
        items: state.items.map(i =>
          i.productId === productId
            ? { ...i, quantity: Math.max(1, Math.min(quantity, i.stock)) }
            : i
        ),
      })),

      clearCart: () => set({ items: [] }),

      getSubtotal: () => get().items.reduce(
        (sum, i) => sum + i.price * i.quantity, 0
      ),

      getTotalItems: () => get().items.reduce(
        (sum, i) => sum + i.quantity, 0
      ),
    }),
    { name: 'agroelite-cart' }
  )
);
```

### Order Number Generator
```typescript
function generateOrderNumber(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `AG-${date}-${random}`;
}
```

### Checkout Validation (Zod)
```typescript
const checkoutSchema = z.object({
  customerName: z.string().min(2, 'Минимум 2 символа'),
  customerPhone: z.string().regex(/^\+7\d{10}$/, 'Неверный формат телефона'),
  customerEmail: z.string().email().optional().or(z.literal('')),
  deliveryMethod: z.enum(['pickup', 'courier', 'post']),
  deliveryAddress: z.string().optional(),
  deliveryCity: z.string().optional(),
  deliveryNote: z.string().optional(),
  paymentMethod: z.enum(['cash', 'transfer', 'on_delivery']),
});
```

---

## 🎨 UI/UX Важные детали

### Cart Page
- Таблица на desktop, карточки на mobile
- Quantity selector: кнопки - / + с disabled на min(1) и max(stock)
- Удаление: анимация исчезновения (Framer Motion: `exit={{ opacity: 0, height: 0 }}`)
- Промокод: disabled input с "Скоро" tooltip (полный функционал — Stage 5)
- Summary: sticky sidebar на desktop

### Checkout
- Stepper визуально (1-2-3) но без реальных шагов — всё на одной странице
- Phone mask: автоматическое форматирование `+7 (XXX) XXX-XX-XX`
- Delivery fee рассчитывается автоматически:
  - Самовывоз: 0 ₸
  - Курьер: 2000 ₸ (бесплатно от 50 000 ₸)
  - Почта: 3000 ₸

### Order Confirmation
- Confetti / checkmark animation
- Clean, спокойный дизайн (зелёная тема)
- Центрированный layout

---

## 🧪 Тестирование Stage 3

1. Добавить товар из каталога → badge в header обновляется
2. Открыть корзину → товары отображаются
3. Изменить количество → сумма пересчитывается
4. Удалить товар → анимация, обновление
5. Пустая корзина → EmptyCart component
6. Перейти к оформлению → форма отображается
7. Заполнить форму → валидация работает
8. Submit → заказ создаётся, redirect на confirmation
9. Страница подтверждения → все детали показаны
10. Обновить страницу → корзина сохранена (localStorage)
11. Mobile: вся логика работает на телефоне

---

## 📝 Заметки

- Cart живёт в Zustand store (client-side) — не нужен backend для корзины
- При checkout — проверяем stock в API перед созданием заказа
- Order confirmation — server component, загружает заказ из DB
- Toast система — глобальная, монтируется в root layout
- Phone mask — можно использовать react-input-mask или свой regex
- Delivery fee logic — пока hardcoded, в будущем — из настроек admin
