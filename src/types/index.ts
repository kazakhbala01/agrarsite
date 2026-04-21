import type { Locale } from "@/lib/constants";

export type LocalizedContent = Record<Locale, string>;

export type DemoCategory = {
  slug: string;
  icon: string;
  image: string;
  nameRu: string;
  nameKk: string;
  nameEn: string;
  descRu: string;
  descKk: string;
  descEn: string;
  sortOrder: number;
};

export type DemoProductAttribute = {
  nameRu: string;
  nameKk: string;
  nameEn: string;
  valueRu: string;
  valueKk: string;
  valueEn: string;
  sortOrder: number;
};

export type DemoProduct = {
  slug: string;
  sku: string;
  categorySlug: string;
  emoji: string;
  image: string;
  nameRu: string;
  nameKk: string;
  nameEn: string;
  descRu: string;
  descKk: string;
  descEn: string;
  shortDescRu: string;
  shortDescKk: string;
  shortDescEn: string;
  price: number;
  oldPrice?: number;
  currency: string;
  stock: number;
  unit: string;
  brand: string;
  manufacturer: string;
  countryOrigin: string;
  badges: string[];
  isFeatured: boolean;
  rating: number;
  reviewCount: number;
  attributes: DemoProductAttribute[];
};

export type DemoBanner = {
  id: string;
  titleRu: string;
  titleKk: string;
  titleEn: string;
  subtitleRu: string;
  subtitleKk: string;
  subtitleEn: string;
  imageDesktop: string;
  imageMobile?: string;
  link: string;
  buttonTextRu: string;
  buttonTextKk: string;
  buttonTextEn: string;
  position: string;
  sortOrder: number;
};

export type DemoOrder = {
  orderNumber: string;
  status: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryMethod: string;
  deliveryAddress: string;
  deliveryCity: string;
  deliveryNote?: string;
  paymentMethod: string;
  paymentStatus: string;
  source: string;
  notes?: string;
  items: Array<{
    productSlug: string;
    quantity: number;
  }>;
};

export type CartItem = {
  id: string;
  productId?: string;
  slug?: string;
  name: string;
  price: number;
  oldPrice?: number;
  quantity: number;
  image?: string;
  unit?: string;
  stock: number;
};
