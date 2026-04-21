"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { useToastStore } from "./toast-store";
import type { CartItem } from "@/types";

type CartStore = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTotalItems: () => number;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const qtyToAdd = item.quantity || 1;
        set((state) => {
          const existingItem = state.items.find(
            (currentItem) => currentItem.id === item.id
          );

          if (!existingItem) {
            useToastStore.getState().addToast({
              title: "Добавлено",
              message: "Товар успешно добавлен в корзину",
              type: "success",
            });
            return {
              items: [...state.items, { ...item, quantity: qtyToAdd }],
            };
          }

          useToastStore.getState().addToast({
            title: "Обновлено",
            message: "Количество товара в корзине увеличено",
            type: "success",
          });
          
          return {
            items: state.items.map((currentItem) =>
              currentItem.id === item.id
                ? {
                    ...currentItem,
                    quantity: Math.min(
                      currentItem.quantity + qtyToAdd,
                      currentItem.stock
                    ),
                  }
                : currentItem
            ),
          };
        });
      },
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.id === id
                ? {
                    ...item,
                    quantity: Math.max(1, Math.min(quantity, item.stock)),
                  }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),
      clearCart: () => set({ items: [] }),
      getSubtotal: () => {
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      },
      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: "agroelite-cart",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
