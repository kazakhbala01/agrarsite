export const SITE_NAME = "AgroElite";
export const SITE_DESCRIPTION =
  "Профессиональные аграрные решения для повышения урожайности.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const LOCALES = ["ru", "kk", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "ru";

export const LOCALE_NAMES: Record<Locale, string> = {
  ru: "Русский",
  kk: "Қазақша",
  en: "English",
};

export const NAV_LINKS = [
  { key: "catalog", href: "/catalog" },
  { key: "about", href: "#advantages" },
  { key: "contact", href: "#contact" },
  { key: "faq", href: "#faq" },
] as const;

export const ADMIN_NAV_LINKS = [
  { key: "dashboard", href: "/admin/dashboard" },
  { key: "login", href: "/admin/login" },
] as const;

export const PRODUCT_CATEGORIES = [
  { id: "fertilizers", icon: "Droplets" },
  { id: "protection", icon: "Shield" },
  { id: "microelements", icon: "Atom" },
  { id: "biostimulants", icon: "Leaf" },
  { id: "calcium", icon: "FlaskConical" },
  { id: "growth-activators", icon: "TrendingUp" },
  { id: "liquid-fertilizers", icon: "Beaker" },
  { id: "dry-fertilizers", icon: "Package" },
] as const;

export const ADVANTAGES = [
  { id: "yield", icon: "TrendingUp" },
  { id: "nutrition", icon: "Leaf" },
  { id: "roots", icon: "TreeDeciduous" },
  { id: "savings", icon: "PiggyBank" },
  { id: "eco", icon: "Recycle" },
  { id: "delivery", icon: "Truck" },
] as const;

export const PRODUCT_BADGES = ["popular", "new", "sale", "bestseller"] as const;
export type ProductBadge = (typeof PRODUCT_BADGES)[number];

export const SOCIAL_LINKS = {
  whatsapp: "https://wa.me/77001234567",
  telegram: "https://t.me/agroelite",
  instagram: "https://instagram.com/agroelite",
  facebook: "https://facebook.com/agroelite",
};

export const CONTACT_INFO = {
  phone: "+7 (700) 123-45-67",
  email: "info@agroelite.kz",
  address: "г. Алматы, ул. Абая 150, офис 301",
  workHours: "Пн-Пт: 9:00 - 18:00",
};

export const DELIVERY_CONFIG = {
  freeThreshold: 50000,
  courierFee: 2000,
  postFee: 3000,
};

export const ORDER_STATUSES = {
  new: { label: "Новый", color: "amber" },
  confirmed: { label: "Подтверждён", color: "blue" },
  processing: { label: "В обработке", color: "purple" },
  shipped: { label: "Отправлен", color: "orange" },
  delivered: { label: "Доставлен", color: "green" },
  cancelled: { label: "Отменён", color: "red" },
} as const;

export const ITEMS_PER_PAGE = 12;
