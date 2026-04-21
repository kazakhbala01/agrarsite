import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/db";

import {
  demoBanners,
  demoCategories,
  demoOrders,
  demoProducts,
} from "../src/lib/mock-data";

async function seedAdmin() {
  const password = await bcrypt.hash("admin123", 10);

  await prisma.admin.upsert({
    where: {
      email: "admin@agroelite.kz",
    },
    update: {
      name: "AgroElite Admin",
      password,
      role: "super_admin",
    },
    create: {
      email: "admin@agroelite.kz",
      name: "AgroElite Admin",
      password,
      role: "super_admin",
    },
  });
}

async function seedCategories() {
  const categoryMap = new Map<string, string>();

  for (const category of demoCategories) {
    const record = await prisma.category.upsert({
      where: {
        slug: category.slug,
      },
      update: {
        nameRu: category.nameRu,
        nameKk: category.nameKk,
        nameEn: category.nameEn,
        descRu: category.descRu,
        descKk: category.descKk,
        descEn: category.descEn,
        icon: category.icon,
        image: category.image,
        sortOrder: category.sortOrder,
        isActive: true,
      },
      create: {
        slug: category.slug,
        nameRu: category.nameRu,
        nameKk: category.nameKk,
        nameEn: category.nameEn,
        descRu: category.descRu,
        descKk: category.descKk,
        descEn: category.descEn,
        icon: category.icon,
        image: category.image,
        sortOrder: category.sortOrder,
        isActive: true,
      },
    });

    categoryMap.set(category.slug, record.id);
  }

  return categoryMap;
}

async function seedProducts(categoryMap: Map<string, string>) {
  const productMap = new Map<string, { id: string; nameRu: string; price: number }>();

  for (const product of demoProducts) {
    const categoryId = categoryMap.get(product.categorySlug);

    if (!categoryId) {
      throw new Error(`Category not found for product: ${product.slug}`);
    }

    const record = await prisma.product.upsert({
      where: {
        slug: product.slug,
      },
      update: {
        sku: product.sku,
        nameRu: product.nameRu,
        nameKk: product.nameKk,
        nameEn: product.nameEn,
        descRu: product.descRu,
        descKk: product.descKk,
        descEn: product.descEn,
        shortDescRu: product.shortDescRu,
        shortDescKk: product.shortDescKk,
        shortDescEn: product.shortDescEn,
        price: product.price,
        oldPrice: product.oldPrice,
        currency: product.currency,
        stock: product.stock,
        unit: product.unit,
        brand: product.brand,
        manufacturer: product.manufacturer,
        countryOrigin: product.countryOrigin,
        categoryId,
        badges: product.badges,
        isActive: true,
        isFeatured: product.isFeatured,
        rating: product.rating,
        reviewCount: product.reviewCount,
        viewCount: product.reviewCount * 11,
        metaTitleRu: product.nameRu,
        metaTitleKk: product.nameKk,
        metaTitleEn: product.nameEn,
        metaDescRu: product.shortDescRu,
        metaDescKk: product.shortDescKk,
        metaDescEn: product.shortDescEn,
        images: {
          deleteMany: {},
          create: [
            {
              url: product.image,
              alt: product.nameRu,
              sortOrder: 0,
            },
          ],
        },
        attributes: {
          deleteMany: {},
          create: product.attributes.map((attribute) => ({
            nameRu: attribute.nameRu,
            nameKk: attribute.nameKk,
            nameEn: attribute.nameEn,
            valueRu: attribute.valueRu,
            valueKk: attribute.valueKk,
            valueEn: attribute.valueEn,
            sortOrder: attribute.sortOrder,
          })),
        },
      },
      create: {
        slug: product.slug,
        sku: product.sku,
        nameRu: product.nameRu,
        nameKk: product.nameKk,
        nameEn: product.nameEn,
        descRu: product.descRu,
        descKk: product.descKk,
        descEn: product.descEn,
        shortDescRu: product.shortDescRu,
        shortDescKk: product.shortDescKk,
        shortDescEn: product.shortDescEn,
        price: product.price,
        oldPrice: product.oldPrice,
        currency: product.currency,
        stock: product.stock,
        unit: product.unit,
        brand: product.brand,
        manufacturer: product.manufacturer,
        countryOrigin: product.countryOrigin,
        categoryId,
        badges: product.badges,
        isActive: true,
        isFeatured: product.isFeatured,
        rating: product.rating,
        reviewCount: product.reviewCount,
        viewCount: product.reviewCount * 11,
        metaTitleRu: product.nameRu,
        metaTitleKk: product.nameKk,
        metaTitleEn: product.nameEn,
        metaDescRu: product.shortDescRu,
        metaDescKk: product.shortDescKk,
        metaDescEn: product.shortDescEn,
        images: {
          create: [
            {
              url: product.image,
              alt: product.nameRu,
              sortOrder: 0,
            },
          ],
        },
        attributes: {
          create: product.attributes.map((attribute) => ({
            nameRu: attribute.nameRu,
            nameKk: attribute.nameKk,
            nameEn: attribute.nameEn,
            valueRu: attribute.valueRu,
            valueKk: attribute.valueKk,
            valueEn: attribute.valueEn,
            sortOrder: attribute.sortOrder,
          })),
        },
      },
      select: {
        id: true,
        nameRu: true,
        price: true,
      },
    });

    productMap.set(product.slug, {
      id: record.id,
      nameRu: record.nameRu,
      price: Number(record.price),
    });
  }

  return productMap;
}

async function seedBanners() {
  for (const banner of demoBanners) {
    await prisma.banner.upsert({
      where: {
        id: banner.id,
      },
      update: {
        titleRu: banner.titleRu,
        titleKk: banner.titleKk,
        titleEn: banner.titleEn,
        subtitleRu: banner.subtitleRu,
        subtitleKk: banner.subtitleKk,
        subtitleEn: banner.subtitleEn,
        imageDesktop: banner.imageDesktop,
        imageMobile: banner.imageMobile,
        link: banner.link,
        buttonTextRu: banner.buttonTextRu,
        buttonTextKk: banner.buttonTextKk,
        buttonTextEn: banner.buttonTextEn,
        position: banner.position,
        sortOrder: banner.sortOrder,
        isActive: true,
      },
      create: {
        id: banner.id,
        titleRu: banner.titleRu,
        titleKk: banner.titleKk,
        titleEn: banner.titleEn,
        subtitleRu: banner.subtitleRu,
        subtitleKk: banner.subtitleKk,
        subtitleEn: banner.subtitleEn,
        imageDesktop: banner.imageDesktop,
        imageMobile: banner.imageMobile,
        link: banner.link,
        buttonTextRu: banner.buttonTextRu,
        buttonTextKk: banner.buttonTextKk,
        buttonTextEn: banner.buttonTextEn,
        position: banner.position,
        sortOrder: banner.sortOrder,
        isActive: true,
      },
    });
  }
}

async function seedOrders(
  productMap: Map<string, { id: string; nameRu: string; price: number }>
) {
  for (const order of demoOrders) {
    const lineItems = order.items.map((item) => {
      const product = productMap.get(item.productSlug);

      if (!product) {
        throw new Error(`Product not found for order item: ${item.productSlug}`);
      }

      return {
        productId: product.id,
        nameRu: product.nameRu,
        quantity: item.quantity,
        price: product.price,
        total: product.price * item.quantity,
      };
    });

    const subtotal = lineItems.reduce((sum, item) => sum + item.total, 0);
    const deliveryFee = order.deliveryMethod === "courier" ? 2000 : 0;

    await prisma.order.upsert({
      where: {
        orderNumber: order.orderNumber,
      },
      update: {
        status: order.status,
        subtotal,
        deliveryFee,
        discount: 0,
        total: subtotal + deliveryFee,
        currency: "KZT",
        customerName: order.customerName,
        customerPhone: order.customerPhone,
        customerEmail: order.customerEmail,
        deliveryMethod: order.deliveryMethod,
        deliveryAddress: order.deliveryAddress,
        deliveryCity: order.deliveryCity,
        deliveryNote: order.deliveryNote,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        notes: order.notes,
        source: order.source,
        items: {
          deleteMany: {},
          create: lineItems,
        },
      },
      create: {
        orderNumber: order.orderNumber,
        status: order.status,
        subtotal,
        deliveryFee,
        discount: 0,
        total: subtotal + deliveryFee,
        currency: "KZT",
        customerName: order.customerName,
        customerPhone: order.customerPhone,
        customerEmail: order.customerEmail,
        deliveryMethod: order.deliveryMethod,
        deliveryAddress: order.deliveryAddress,
        deliveryCity: order.deliveryCity,
        deliveryNote: order.deliveryNote,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        notes: order.notes,
        source: order.source,
        items: {
          create: lineItems,
        },
      },
    });
  }
}

async function main() {
  await seedAdmin();
  const categoryMap = await seedCategories();
  const productMap = await seedProducts(categoryMap);
  await seedBanners();
  await seedOrders(productMap);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
