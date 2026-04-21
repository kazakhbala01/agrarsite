"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LOCALES, LOCALE_NAMES, type Locale } from "@/lib/constants";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  currentLocale: Locale;
  className?: string;
};

export function LanguageSwitcher({
  currentLocale,
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname();

  const getLocalizedPathname = (nextLocale: Locale) => {
    const segments = pathname.split("/");

    if (LOCALES.includes(segments[1] as Locale)) {
      segments[1] = nextLocale;
      return segments.join("/") || `/${nextLocale}`;
    }

    return `/${nextLocale}${pathname}`;
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full bg-slate-100/80 p-1 text-sm shadow-inner",
        className
      )}
    >
      {LOCALES.map((locale) => (
        <Link
          key={locale}
          href={getLocalizedPathname(locale)}
          className={cn(
            "rounded-full px-3.5 py-1.5 font-medium transition-all duration-200",
            locale === currentLocale
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
          )}
        >
          {LOCALE_NAMES[locale]}
        </Link>
      ))}
    </div>
  );
}
