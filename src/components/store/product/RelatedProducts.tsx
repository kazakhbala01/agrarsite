import * as React from "react";

import { ProductGrid } from "../catalog/ProductGrid";
import { prisma } from "@/lib/db";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function RelatedProducts({ categoryId, currentProductId, lang, dictionary }: any) {
  const products = await prisma.product.findMany({
    where: {
      categoryId,
      id: { not: currentProductId },
      isActive: true,
    },
    take: 4,
    include: {
      category: true,
      images: { take: 1, orderBy: { sortOrder: "asc" } },
    },
    orderBy: { createdAt: "desc" },
  });

  if (!products || products.length === 0) return null;

  // Serialize Prisma Decimal fields for client components
  const serializedProducts = products.map((p: any) => ({
    ...p,
    price: Number(p.price),
    oldPrice: p.oldPrice ? Number(p.oldPrice) : null,
    costPrice: p.costPrice ? Number(p.costPrice) : null,
    rating: p.rating ? Number(p.rating) : null,
  }));

  return (
    <section className="mt-16 sm:mt-24 border-t border-slate-200 pt-12 sm:pt-16">
      <h2 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight">
        {dictionary?.relatedProducts || "Похожие товары"}
      </h2>
      <ProductGrid products={serializedProducts} lang={lang} dictionary={dictionary} />
    </section>
  );
}
