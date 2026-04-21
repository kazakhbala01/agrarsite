"use client";

import * as React from "react";

import { useCartStore } from "@/stores/cart-store";

import { CartItemRow } from "./CartItemRow";
import { CartSummary } from "./CartSummary";
import { EmptyCart } from "./EmptyCart";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function CartPage({ lang, dictionary }: any) {
  const { items } = useCartStore();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="animate-pulse h-[400px] w-full bg-slate-50 rounded-3xl border border-slate-100" />
    );
  }

  if (items.length === 0) {
    return <EmptyCart lang={lang} dictionary={dictionary} />;
  }

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="flex flex-col gap-6 lg:col-span-8">
        <div className="card-surface p-4 sm:p-8">
          <div className="flex flex-col">
            {items.map((item) => (
              <CartItemRow key={item.id} item={item} lang={lang} />
            ))}
          </div>
        </div>
      </div>
      <div className="lg:col-span-4">
        <CartSummary lang={lang} />
      </div>
    </div>
  );
}
