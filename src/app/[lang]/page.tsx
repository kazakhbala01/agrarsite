import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";

import { AdvantagesSection } from "@/components/store/home/advantages-section";
import { CategoriesSection } from "@/components/store/home/categories-section";
import { CTASection } from "@/components/store/home/cta-section";
import { FAQSection } from "@/components/store/home/faq-section";
import { FeaturedProductsSection } from "@/components/store/home/featured-products-section";
import { HeroSection } from "@/components/store/home/hero-section";

import { getDictionary, hasLocale } from "./dictionaries";

export const dynamic = "force-dynamic";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!hasLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);
  
  const [banners, categories, productsCount, featuredProducts] = await Promise.all([
     prisma.banner.findMany({ where: { isActive: true, position: 'hero' }, orderBy: { sortOrder: "asc" } }),
     prisma.category.findMany({ where: { isActive: true, parentId: null }, orderBy: { sortOrder: "asc" }, include: { _count: { select: { products: true } } } }),
     prisma.product.count({ where: { isActive: true } }),
     prisma.product.findMany({
        where: { isActive: true, isFeatured: true },
        take: 8,
        include: { images: { take: 1, orderBy: { sortOrder: 'asc' } }, category: true }
     })
  ]);

  // Serialize Prisma Decimal fields for client components
  const serializedFeatured = featuredProducts.map((p) => ({
    ...p,
    price: Number(p.price),
    oldPrice: p.oldPrice ? Number(p.oldPrice) : null,
    costPrice: p.costPrice ? Number(p.costPrice) : null,
    rating: p.rating ? Number(p.rating) : null,
  }));

  return (
    <>
      <HeroSection
        lang={lang}
        banners={banners}
        categoryCount={categories.length}
        productCount={productsCount}
        dictionary={dictionary.home.hero}
      />
      <CategoriesSection
        lang={lang}
        categories={categories}
        dictionary={dictionary.home.categories}
      />
      <FeaturedProductsSection
        lang={lang}
        products={serializedFeatured}
        dictionary={dictionary.home.products}
        productDictionary={dictionary.products}
      />
      <AdvantagesSection dictionary={dictionary.home.advantages} />
      <FAQSection dictionary={dictionary.home.faq} />
      <CTASection lang={lang} dictionary={dictionary.home.cta} />
    </>
  );
}
