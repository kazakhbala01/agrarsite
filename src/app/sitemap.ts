import { MetadataRoute } from 'next';
import { prisma } from '@/lib/db';
import { LOCALES } from '@/lib/constants';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

  const categories = await prisma.category.findMany({
    where: { isActive: true },
    select: { slug: true, updatedAt: true },
  });

  const products = await prisma.product.findMany({
    where: { isActive: true },
    select: { slug: true, updatedAt: true },
  });

  const sitemapEntries: MetadataRoute.Sitemap = [];
  const staticRoutes = ['', '/catalog', '/cart', '/checkout'];

  LOCALES.forEach((locale) => {
    staticRoutes.forEach((route) => {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: route === '' ? 1 : 0.8,
      });
    });

    categories.forEach((category) => {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}/catalog/${category.slug}`,
        lastModified: category.updatedAt,
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    });

    products.forEach((product) => {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}/products/${product.slug}`,
        lastModified: product.updatedAt,
        changeFrequency: 'daily',
        priority: 0.9,
      });
    });
  });

  return sitemapEntries;
}
