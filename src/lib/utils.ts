import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/lib/constants";

const cyrillicToLatinMap: Record<string, string> = {
  а: "a",
  ә: "a",
  б: "b",
  в: "v",
  г: "g",
  ғ: "gh",
  д: "d",
  е: "e",
  ё: "e",
  ж: "zh",
  з: "z",
  и: "i",
  й: "i",
  к: "k",
  қ: "q",
  л: "l",
  м: "m",
  н: "n",
  ң: "ng",
  о: "o",
  ө: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ұ: "u",
  ү: "u",
  ф: "f",
  х: "h",
  һ: "h",
  ц: "ts",
  ч: "ch",
  ш: "sh",
  щ: "shch",
  ъ: "",
  ы: "y",
  і: "i",
  ь: "",
  э: "e",
  ю: "yu",
  я: "ya",
};

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(
  price: number,
  currency: string = "KZT",
  locale: string = "ru-KZ"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatNumber(num: number, locale: string = "ru-KZ"): string {
  return new Intl.NumberFormat(locale).format(num);
}

export function formatDate(
  date: Date | string,
  locale: string = DEFAULT_LOCALE
): string {
  const value = typeof date === "string" ? new Date(date) : date;

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(value);
}

export function formatDateShort(date: Date | string, locale: string = "ru-KZ") {
  const value = typeof date === "string" ? new Date(date) : date;

  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(value);
}

export function slugify(text: string): string {
  const transliterated = text
    .toLowerCase()
    .normalize("NFKD")
    .split("")
    .map((character) => cyrillicToLatinMap[character] ?? character)
    .join("");

  const slug = transliterated
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || "item";
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) {
    return str;
  }

  return `${str.slice(0, length)}...`;
}

export function getDiscountPercentage(price: number, oldPrice: number): number {
  if (!oldPrice || oldPrice <= price) {
    return 0;
  }

  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export function generateOrderNumber(date: Date = new Date()): string {
  const formattedDate = date.toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0");

  return `AG-${formattedDate}-${random}`;
}

export function getLocalizedField(
  item: Record<string, unknown>,
  field: string,
  lang: string
): string {
  const suffixMap: Record<string, string> = { ru: "Ru", kk: "Kk", en: "En" };
  const suffix = suffixMap[lang] ?? "Ru";
  const key = `${field}${suffix}`;

  return (item[key] as string) || (item[`${field}Ru`] as string) || "";
}

export function getLocalizedValue(
  content: Record<Locale, string>,
  lang: Locale
): string {
  return content[lang] || content[DEFAULT_LOCALE];
}

export function getStockStatus(stock: number): "in_stock" | "low" | "out" {
  if (stock <= 0) {
    return "out";
  }

  if (stock <= 5) {
    return "low";
  }

  return "in_stock";
}

export function isLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function buildLocalePath(lang: Locale, href: string): string {
  if (/^https?:\/\//.test(href)) {
    return href;
  }

  if (href.startsWith("#")) {
    return `/${lang}${href}`;
  }

  if (href === "/") {
    return `/${lang}`;
  }

  return `/${lang}${href.startsWith("/") ? href : `/${href}`}`;
}
