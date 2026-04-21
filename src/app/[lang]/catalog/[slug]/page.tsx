import { Metadata } from "next";
import { notFound } from "next/navigation";
import * as React from "react";

import { Breadcrumbs } from "@/components/store/common/Breadcrumbs";
import { AddToCartBlock } from "@/components/store/product/AddToCartBlock";
import { ProductGallery } from "@/components/store/product/ProductGallery";
import { ProductInfo } from "@/components/store/product/ProductInfo";
import { ProductTabs } from "@/components/store/product/ProductTabs";
import { RelatedProducts } from "@/components/store/product/RelatedProducts";
import { Locale } from "@/lib/constants";
import { prisma } from "@/lib/db";
import { getLocalizedField } from "@/lib/utils";

import { getDictionary, hasLocale } from "../../dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lang: string }>;
}): Promise<Metadata> {
  const { slug, lang } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });

  if (!product) return {};

  const title =
    getLocalizedField(product, "metaTitle", lang) ||
    getLocalizedField(product, "name", lang);
  const desc =
    getLocalizedField(product, "metaDesc", lang) ||
    getLocalizedField(product, "shortDesc", lang);

  return {
    title: `${title} | AgroElite`,
    description: desc,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string; lang: string }>;
}) {
  const { slug, lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dictionary = await getDictionary(lang as Locale);

  const product = await prisma.product.findFirst({
    where: {
      slug,
      isActive: true,
    },
    include: {
      category: true,
      images: { orderBy: { sortOrder: "asc" } },
      attributes: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (!product) {
    notFound();
  }

  // Record view count tracking (non-blocking) in a real app would be here via a different API.
  // We can update the viewCount async
  prisma.product.update({
     where: { id: product.id },
     data: { viewCount: { increment: 1 } }
  }).catch(() => {});

  // Serialize Prisma Decimal fields to plain numbers for client components
  const serializedProduct = {
    ...product,
    price: Number(product.price),
    oldPrice: product.oldPrice ? Number(product.oldPrice) : null,
    costPrice: product.costPrice ? Number(product.costPrice) : null,
    rating: product.rating ? Number(product.rating) : null,
  };

  const productName = getLocalizedField(serializedProduct, "name", lang);
  const categoryName = serializedProduct.category
    ? getLocalizedField(serializedProduct.category, "name", lang)
    : "";

  return (
    <div className="container-shell py-8 md:py-12">
      <Breadcrumbs
        lang={lang}
        items={[
          {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            label: (dictionary as any)?.catalogTitle || "Каталог",
            href: `/${lang}/catalog`,
          },
          ...(serializedProduct.category
            ? [
                {
                  label: categoryName,
                  href: `/${lang}/catalog?category=${serializedProduct.category.slug}`,
                },
              ]
            : []),
          { label: productName, href: `/${lang}/catalog/${slug}` },
        ]}
        className="mb-8"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <div>
          <ProductGallery images={serializedProduct.images} />
        </div>

        <div>
          <ProductInfo product={serializedProduct} lang={lang} dictionary={dictionary} />
          <AddToCartBlock product={serializedProduct} lang={lang} dictionary={dictionary} />
        </div>
      </div>

      <ProductTabs product={serializedProduct} lang={lang} dictionary={dictionary} />

      <React.Suspense
        fallback={
          <div className="h-64 mt-16 animate-pulse bg-slate-100 rounded-2xl" />
        }
      >
        <RelatedProducts
          categoryId={serializedProduct.categoryId}
          currentProductId={serializedProduct.id}
          lang={lang}
          dictionary={dictionary}
        />
      </React.Suspense>
    </div>
  );
}
