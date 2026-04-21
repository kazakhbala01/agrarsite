import { Metadata } from "next";
import { notFound } from "next/navigation";
import * as React from "react";

import { CartPage } from "@/components/store/cart/CartPage";
import { Breadcrumbs } from "@/components/store/common/Breadcrumbs";
import { Locale } from "@/lib/constants";

import { getDictionary, hasLocale } from "../dictionaries";

export const metadata: Metadata = {
  title: "Корзина покупок | AgroElite",
  description: "Оформление заказа аграрных удобрений",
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
    <div className="container-shell py-8 md:py-12">
      <Breadcrumbs
        lang={lang}
        items={[
          {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            label: (dictionary as any)?.common?.cart || "Корзина",
            href: `/${lang}/cart`,
          },
        ]}
        className="mb-8"
      />
      <h1 className="mb-8 text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {(dictionary as any)?.common?.cart || "Корзина"}
      </h1>

      <CartPage lang={lang} dictionary={dictionary} />
    </div>
  );
}
