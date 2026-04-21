"use client";

import Link from "next/link";
import * as React from "react";

import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";

export function CartSummary({ lang }: { lang: string }) {
  const { getSubtotal, getTotalItems } = useCartStore();
  const subtotal = getSubtotal();
  const hasFreeShipping = subtotal >= 50000;
  const shippingFee = hasFreeShipping ? 0 : 2000;
  const total = subtotal + shippingFee;

  return (
    <div className="card-surface p-6 sm:p-8 sticky top-32">
      <h2 className="text-xl font-bold text-slate-900 mb-6 tracking-tight">Ваш заказ</h2>

      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">Товары ({getTotalItems()})</span>
          <span className="font-medium text-slate-900">
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">Доставка</span>
          <span className="font-medium text-slate-900">
            {shippingFee === 0 ? "Бесплатно" : formatPrice(shippingFee)}
          </span>
        </div>
        
        {!hasFreeShipping && (
           <p className="text-xs text-slate-400 mt-1">До бесплатной доставки: {formatPrice(50000 - subtotal)}</p>
        )}

        <div className="border-t border-slate-100 pt-4 mt-6">
          <div className="flex items-center justify-between mb-8">
            <span className="text-base font-bold text-slate-900">Итого</span>
            <span className="text-2xl font-bold text-slate-900">
              {formatPrice(total)}
            </span>
          </div>

          <Link
            href={`/${lang}/checkout`}
            className="flex w-full items-center justify-center rounded-full bg-slate-900 px-4 py-4 text-sm font-semibold text-white transition-all shadow-md shadow-slate-900/10 hover:scale-105 active:scale-95 focus:ring-2 focus:ring-primary"
          >
            Перейти к оформлению
          </Link>

          <Link
            href={`/${lang}/catalog`}
            className="mt-4 flex w-full items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Продолжить покупки
          </Link>
        </div>
      </div>
    </div>
  );
}
