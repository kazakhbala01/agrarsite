"use client";

import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";

import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function MiniCart({ lang, dictionary }: any) {
  const { items, getTotalItems, getSubtotal } = useCartStore();
  const [isOpen, setIsOpen] = React.useState(false);

  // Avoid hydration mismatch by checking mounting
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const totalItems = mounted ? getTotalItems() : 0;
  const subtotal = mounted ? getSubtotal() : 0;

  return (
    <div className="relative" onMouseLeave={() => setIsOpen(false)}>
      <button
        onMouseEnter={() => setIsOpen(true)}
        className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-primary hover:text-white transition-colors focus:outline-none"
        aria-label="Cart"
      >
        <ShoppingCart className="h-5 w-5" />
        {totalItems > 0 && (
          <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
            {totalItems}
          </span>
        )}
      </button>

      {isOpen && mounted && (
        <div className="absolute right-0 top-full z-50 mt-3 w-80 sm:w-96 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl animate-in slide-in-from-top-2">
          <h3 className="mb-4 text-sm font-semibold text-slate-900 border-b border-slate-100 pb-3">
            {(dictionary && dictionary.cart) || "Корзина"} ({totalItems})
          </h3>

          {items.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-500">
              Ваша корзина пуста
            </div>
          ) : (
            <>
              <div className="max-h-64 overflow-y-auto pr-2 space-y-4 mb-4 scrollbar-hide">
                {items.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-slate-50 border border-slate-100">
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
                    <div className="flex flex-1 flex-col justify-center py-1">
                      <Link href={`/${lang}/catalog/${item.slug || item.id}`} className="text-sm font-medium text-slate-900 line-clamp-1 hover:text-primary transition-colors">
                        {item.name}
                      </Link>
                      <p className="text-xs text-slate-500 mt-1">
                        {item.quantity} шт x {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>
                ))}
                {items.length > 3 && (
                  <p className="text-xs text-center text-slate-400 mt-4 pt-2 border-t border-slate-50">
                    и еще {items.length - 3} товаров...
                  </p>
                )}
              </div>
              <div className="mb-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm font-medium text-slate-500">
                  Подытог:
                </span>
                <span className="text-lg font-bold text-slate-900">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href={`/${lang}/cart`}
                  className="block w-full rounded-xl border border-slate-200 py-2.5 text-center text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  В корзину
                </Link>
                <Link
                  href={`/${lang}/checkout`}
                  className="block w-full rounded-xl bg-primary py-2.5 text-center text-sm font-medium text-white hover:bg-primary/90 transition-colors shadow-sm"
                >
                  Оформить
                </Link>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
