import { Metadata } from "next";
import { notFound } from "next/navigation";
import * as React from "react";

import { CatalogFilters } from "@/components/store/catalog/CatalogFilters";
import { CatalogSearch } from "@/components/store/catalog/CatalogSearch";
import { Pagination } from "@/components/store/catalog/Pagination";
import { ProductGrid } from "@/components/store/catalog/ProductGrid";
import { Breadcrumbs } from "@/components/store/common/Breadcrumbs";
import { EmptyState } from "@/components/store/common/EmptyState";
import { Locale } from "@/lib/constants";
import { prisma } from "@/lib/db";
import { getLocalizedField } from "@/lib/utils";

import { getDictionary, hasLocale } from "../dictionaries";

export const metadata: Metadata = {
  title: "Каталог товаров | AgroElite",
  description: "Аграрные удобрения, средства защиты растений и семена",
};

interface CatalogSearchParams {
  category?: string;
  search?: string;
  sort?: string;
  minPrice?: string;
  maxPrice?: string;
  inStock?: string;
  page?: string;
}

export default async function CatalogPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<CatalogSearchParams>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const filters = await searchParams;
  const dictionary = await getDictionary(lang as Locale);

  // Fetch Categories for Sidebar
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  // Fetch Products based on searchParams
  const search = filters.search || "";
  const categorySlug = filters.category || "";
  const sort = filters.sort || "newest";
  const minPrice = filters.minPrice || "";
  const maxPrice = filters.maxPrice || "";
  const inStock = filters.inStock === "true";
  const page = parseInt(filters.page || "1", 10);
  const limit = 12;
  const skip = (page - 1) * limit;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const where: any = {
    isActive: true,
    ...(categorySlug && { category: { slug: categorySlug } }),
    ...(search && {
      OR: [
        { nameRu: { contains: search, mode: "insensitive" } },
        { nameKk: { contains: search, mode: "insensitive" } },
        { nameEn: { contains: search, mode: "insensitive" } },
        { sku: { contains: search, mode: "insensitive" } },
      ],
    }),
    ...(minPrice && { price: { gte: Number(minPrice) } }),
    ...(maxPrice && { price: { lte: Number(maxPrice) } }),
    ...(inStock && { stock: { gt: 0 } }),
  };

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy:
        sort === "price_asc"
          ? { price: "asc" }
          : sort === "price_desc"
          ? { price: "desc" }
          : sort === "popular"
          ? { viewCount: "desc" }
          : { createdAt: "desc" },
      skip,
      take: limit,
      include: {
        category: true,
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
      },
    }),
    prisma.product.count({ where }),
  ]);

  const totalPages = Math.ceil(total / limit);

  // Serialize Prisma Decimal fields to plain numbers for client components
  const serializedProducts = products.map((p) => ({
    ...p,
    price: Number(p.price),
    oldPrice: p.oldPrice ? Number(p.oldPrice) : null,
    costPrice: p.costPrice ? Number(p.costPrice) : null,
    rating: p.rating ? Number(p.rating) : null,
  }));

  return (
    <div className="container-shell py-8 md:py-12">
      <Breadcrumbs
        lang={lang}
        items={[
          {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            label: (dictionary as any).catalogTitle || "Каталог",
            href: `/${lang}/catalog`,
          },
          ...(categorySlug
            ? [
                {
                  label: getLocalizedField(products[0]?.category || { nameRu: categorySlug }, "name", lang),
                  href: `/${lang}/catalog?category=${categorySlug}`,
                },
              ]
            : []),
        ]}
        className="mb-8"
      />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <CatalogFilters
            categories={categories.filter((c) => !c.parentId)}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            dictionary={(dictionary as any)?.catalog || dictionary}
            lang={lang}
          />
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {(dictionary as any).catalogTitle || "Каталог товаров"}
            </h1>
            <div className="w-full sm:w-80">
              <CatalogSearch
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                placeholder={(dictionary as any).searchPlaceholder || "Поиск..."}
              />
            </div>
          </div>

          {serializedProducts.length > 0 ? (
            <>
              <ProductGrid products={serializedProducts} lang={lang} dictionary={dictionary} />
              <Pagination totalPages={totalPages} currentPage={page} />
            </>
          ) : (
            <EmptyState
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              title={(dictionary as any).noProductsFound || "Товары не найдены"}
              description={
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (dictionary as any).tryDifferentFilters ||
                "Попробуйте изменить параметры фильтрации или строку поиска."
              }
            />
          )}
        </main>
      </div>
    </div>
  );
}
