import { Metadata } from "next";
import { notFound } from "next/navigation";
import * as React from "react";

import { CheckoutPage } from "@/components/store/checkout/CheckoutPage";
import { Breadcrumbs } from "@/components/store/common/Breadcrumbs";
import { Locale } from "@/lib/constants";

import { getDictionary, hasLocale } from "../dictionaries";

export const metadata: Metadata = {
  title: "Оформление заказа | AgroElite",
};

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang as Locale);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <Breadcrumbs
        lang={lang}
        items={[
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          { label: (dictionary as any)?.common?.cart || "Корзина", href: `/${lang}/cart` },
          { label: "Оформление заказа", href: `/${lang}/checkout` },
        ]}
        className="mb-8"
      />
      <h1 className="mb-4 text-3xl font-bold tracking-tight text-slate-900">
        Оформление заказа
      </h1>

      <CheckoutPage lang={lang} dictionary={dictionary} />
    </div>
  );
}
