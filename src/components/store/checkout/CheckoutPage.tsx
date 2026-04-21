"use client";

import { useRouter } from "next/navigation";
import * as React from "react";

import { useCartStore } from "@/stores/cart-store";
import { CheckoutForm } from "./CheckoutForm";
import { OrderSummary } from "./OrderSummary";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function CheckoutPage({ lang, dictionary }: any) {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const [mounted, setMounted] = React.useState(false);
  const [deliveryMethod, setDeliveryMethod] = React.useState("courier");

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (mounted && items.length === 0) {
      router.replace(`/${lang}/cart`);
    }
  }, [mounted, items, router, lang]);

  if (!mounted || items.length === 0) {
    return <div className="animate-pulse h-[500px] bg-slate-50 border border-slate-100 rounded-3xl" />;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative pb-16 mt-6">
      <div className="lg:col-span-7 xl:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
        <CheckoutForm
          lang={lang}
          dictionary={dictionary}
          onDeliveryChange={setDeliveryMethod}
          items={items}
          onSuccess={(orderNumber: string) => {
            clearCart();
            router.push(`/${lang}/order/${orderNumber}`);
          }}
        />
      </div>
      <div className="lg:col-span-5 xl:col-span-4">
        <OrderSummary deliveryMethod={deliveryMethod} lang={lang} />
      </div>
    </div>
  );
}
