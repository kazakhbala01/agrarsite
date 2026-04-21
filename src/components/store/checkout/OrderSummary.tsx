"use client";

import Image from "next/image";
import * as React from "react";

import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function OrderSummary({ deliveryMethod, lang }: any) {
  const { items, getSubtotal } = useCartStore();
  const subtotal = getSubtotal();
  const hasFreeShipping = subtotal >= 50000;

  // Calculate delivery fee
  const baseDeliveryFee =
    deliveryMethod === "post" ? 3000 : deliveryMethod === "courier" ? 2000 : 0;
  const finalDeliveryFee = hasFreeShipping ? 0 : baseDeliveryFee;
  const total = subtotal + finalDeliveryFee;

  return (
    <div className="card-surface p-6 sm:p-8 sticky top-32">
      <h2 className="text-xl font-bold text-slate-900 mb-6 tracking-tight">Ваш заказ</h2>
      <div className="max-h-[350px] overflow-y-auto pr-2 space-y-4 mb-6 scrollbar-hide">
        {items.map((item) => (
          <div key={item.id} className="flex gap-4">
            <div className="relative h-16 w-16 flex-shrink-0 overflow-visible rounded-xl bg-white border border-slate-200 shadow-sm">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                 <Image
                   src={
                     item.image ||
                     "https://images.unsplash.com/photo-1592982537447-6f2a6a0a38b1"
                   }
                   alt={item.name}
                   fill
                   className="object-cover"
                 />
              </div>
              <span className="absolute -top-2 -right-2 bg-slate-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-[10px] font-bold z-10 ring-2 ring-slate-50">
                {item.quantity}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-center py-1">
              <p className="text-sm font-medium text-slate-900 line-clamp-2 leading-tight">
                {item.name}
              </p>
              <p className="text-sm justify-self-end mt-auto font-semibold text-slate-900">
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 pt-4 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Подытог</span>
          <span className="font-medium text-slate-900">
            {formatPrice(subtotal)}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Доставка</span>
          <span className="font-medium text-slate-900">
            {finalDeliveryFee === 0 && deliveryMethod !== "pickup"
              ? "Бесплатно"
              : finalDeliveryFee === 0
              ? "0 ₸"
              : formatPrice(finalDeliveryFee)}
          </span>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-4 mt-6">
        <div className="flex justify-between items-center">
          <span className="text-base font-bold text-slate-900">Итого</span>
          <span className="text-2xl font-bold text-slate-900">
            {formatPrice(total)}
          </span>
        </div>
      </div>
    </div>
  );
}
