import "server-only";

import { LOCALES, type Locale } from "@/lib/constants";

const dictionaries = {
  ru: () => import("./dictionaries/ru.json").then((module) => module.default),
  kk: () => import("./dictionaries/kk.json").then((module) => module.default),
  en: () => import("./dictionaries/en.json").then((module) => module.default),
};

export type Dictionary = Awaited<
  ReturnType<(typeof dictionaries)[keyof typeof dictionaries]>
>;

export function hasLocale(locale: string): locale is Locale {
  return LOCALES.includes(locale as Locale);
}

export async function getDictionary(locale: Locale) {
  return dictionaries[locale]() as Promise<Dictionary>;
}
