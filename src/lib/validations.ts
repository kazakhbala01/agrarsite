import { z } from "zod";

const localizedStringSchema = z.object({
  ru: z.string().min(2),
  kk: z.string().min(2),
  en: z.string().min(2),
});

const optionalLocalizedStringSchema = z.object({
  ru: z.string().optional().default(""),
  kk: z.string().optional().default(""),
  en: z.string().optional().default(""),
});

export const categorySchema = z.object({
  slug: z.string().min(2).max(120),
  names: localizedStringSchema,
  descriptions: optionalLocalizedStringSchema,
  icon: z.string().optional().or(z.literal("")),
  image: z.url().optional().or(z.literal("")),
  parentId: z.string().optional().nullable(),
  sortOrder: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export const productAttributeSchema = z.object({
  names: localizedStringSchema,
  values: localizedStringSchema,
  sortOrder: z.number().int().min(0).default(0),
});

export const productSchema = z.object({
  slug: z.string().min(2).max(120),
  sku: z.string().min(3).max(40),
  categoryId: z.string().min(1),
  names: localizedStringSchema,
  descriptions: optionalLocalizedStringSchema,
  shortDescriptions: optionalLocalizedStringSchema,
  price: z.number().nonnegative(),
  oldPrice: z.number().nonnegative().optional(),
  currency: z.string().min(3).max(3).default("KZT"),
  stock: z.number().int().min(0),
  unit: z.string().min(1).max(12).default("шт"),
  brand: z.string().optional().or(z.literal("")),
  manufacturer: z.string().optional().or(z.literal("")),
  countryOrigin: z.string().optional().or(z.literal("")),
  badges: z.array(z.enum(["popular", "new", "sale", "bestseller"])).default([]),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  image: z.url().optional().or(z.literal("")),
  attributes: z.array(productAttributeSchema).default([]),
});

export const orderItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1),
  price: z.number().nonnegative(),
  total: z.number().nonnegative(),
});

export const orderSchema = z.object({
  customerName: z.string().min(2),
  customerPhone: z.string().min(5),
  customerEmail: z.email().optional().or(z.literal("")),
  deliveryMethod: z.enum(["pickup", "courier", "post"]).optional(),
  deliveryAddress: z.string().optional().or(z.literal("")),
  deliveryCity: z.string().optional().or(z.literal("")),
  deliveryNote: z.string().optional().or(z.literal("")),
  paymentMethod: z.enum(["cash", "card", "transfer"]).optional(),
  notes: z.string().optional().or(z.literal("")),
  items: z.array(orderItemSchema).min(1),
  subtotal: z.number().nonnegative(),
  deliveryFee: z.number().nonnegative().default(0),
  discount: z.number().nonnegative().default(0),
  total: z.number().nonnegative(),
});

export type CategoryInput = z.infer<typeof categorySchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type OrderInput = z.infer<typeof orderSchema>;
