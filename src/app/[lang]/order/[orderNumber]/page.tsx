import { Metadata } from "next";
import { notFound } from "next/navigation";
import * as React from "react";

import { OrderConfirmation } from "@/components/store/checkout/OrderConfirmation";
import { Locale } from "@/lib/constants";
import { prisma } from "@/lib/db";

import { getDictionary, hasLocale } from "../../dictionaries";

export const metadata: Metadata = {
  title: "Заказ оформлен | AgroElite",
};

export default async function OrderPage({
  params,
}: {
  params: Promise<{ lang: string; orderNumber: string }>;
}) {
  const { lang, orderNumber } = await params;
  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang as Locale);

  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: { items: true },
  });

  if (!order) {
    notFound();
  }

  // Passing dictionary logic downwards scaling dynamically
  return (
    <div className="container mx-auto max-w-7xl">
      <OrderConfirmation order={order} lang={lang} dictionary={dictionary} />
    </div>
  );
}
