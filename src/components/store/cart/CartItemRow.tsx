"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";

import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";
import type { CartItem } from "@/types";

export function CartItemRow({ item, lang }: { item: CartItem; lang: string }) {
  const { updateQuantity, removeItem } = useCartStore();

  const handleMinus = () => updateQuantity(item.id, item.quantity - 1);
  const handlePlus = () => updateQuantity(item.id, item.quantity + 1);

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6 border-b border-slate-100 last:border-0 relative group">
      <button
        onClick={() => removeItem(item.id)}
        className="absolute top-6 right-0 sm:static text-slate-400 hover:text-red-500 transition-colors p-2 focus:outline-none"
        aria-label="Remove item"
      >
        <Trash2 className="h-5 w-5" />
      </button>

      <div className="flex items-center gap-5 flex-1">
        <Link
          href={`/${lang}/catalog/${item.slug || item.id}`}
          className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-100 shadow-sm"
        >
          <Image
            src={
              item.image ||
              "https://images.unsplash.com/photo-1592982537447-6f2a6a0a38b1?auto=format&fit=crop&q=80&w=400"
            }
            alt={item.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
        </Link>
        <div className="flex flex-col pr-8 sm:pr-0">
          <Link
            href={`/${lang}/catalog/${item.slug || item.id}`}
            className="text-base font-semibold text-slate-900 hover:text-primary transition-colors line-clamp-2"
          >
            {item.name}
          </Link>
          <p className="mt-1 text-sm text-slate-500">
            {formatPrice(item.price)}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between w-full sm:w-auto gap-8 sm:gap-12 mt-4 sm:mt-0 px-2 sm:px-0">
        <div className="flex items-center justify-between border border-slate-200/60 rounded-full bg-slate-50/50 h-[42px] px-1 w-[110px] shadow-inner">
          <button
            onClick={handleMinus}
            disabled={item.quantity <= 1}
            className="p-1.5 text-slate-500 hover:text-slate-900 disabled:opacity-50"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="font-semibold text-slate-900 w-8 text-center text-sm">
            {item.quantity}
          </span>
          <button
            onClick={handlePlus}
            disabled={item.quantity >= item.stock}
            className="p-1.5 text-slate-500 hover:text-slate-900 disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="text-right w-24">
          <p className="text-lg font-bold text-slate-900">
            {formatPrice(item.price * item.quantity)}
          </p>
        </div>
      </div>
    </div>
  );
}
