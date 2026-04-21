"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, PhoneCall, ShoppingBag, X } from "lucide-react";
import { useEffect } from "react";

import { CONTACT_INFO, NAV_LINKS, type Locale } from "@/lib/constants";
import { useCartStore } from "@/stores/cart-store";
import { useUIStore } from "@/stores/ui-store";
import { buildLocalePath, cn } from "@/lib/utils";

import { LanguageSwitcher } from "./language-switcher";

type StoreHeaderProps = {
  lang: Locale;
  dictionary: {
    nav: Record<(typeof NAV_LINKS)[number]["key"], string>;
    common: {
      call: string;
      consultation: string;
      cart: string;
      workingHours: string;
    };
  };
};

export function StoreHeader({ lang, dictionary }: StoreHeaderProps) {
  const pathname = usePathname();
  const items = useCartStore((state) => state.items);
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  const isMobileMenuOpen = useUIStore((state) => state.isMobileMenuOpen);
  const toggleMobileMenu = useUIStore((state) => state.toggleMobileMenu);
  const closeMobileMenu = useUIStore((state) => state.closeMobileMenu);

  useEffect(() => {
    closeMobileMenu();
  }, [pathname, closeMobileMenu]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/50 bg-white/70 backdrop-blur-2xl shadow-sm">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href={`/${lang}`} className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-lg font-black text-white shadow-md shadow-slate-900/10">
              AG
            </div>
            <div className="hidden sm:block">
              <div className="font-heading text-lg font-extrabold tracking-tight text-slate-950">
                AgroElite
              </div>
              <div className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Agro solutions
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.key}
                href={buildLocalePath(lang, link.href)}
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
              >
                {dictionary.nav[link.key]}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${CONTACT_INFO.phone.replace(/[^\d+]/g, "")}`}
            className="hidden xl:flex flex-col items-end rounded-full border border-slate-200 bg-white/80 px-5 py-2 shadow-sm hover:bg-slate-50 transition-colors"
          >
            <span className="text-[10px] uppercase tracking-[0.18em] text-slate-400 whitespace-nowrap">
              {dictionary.common.workingHours}
            </span>
            <span className="text-sm font-semibold text-slate-900 whitespace-nowrap">
              {CONTACT_INFO.phone}
            </span>
          </a>

          <Link
            href={`https://wa.me/77001234567`}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105 active:scale-95 whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" />
            {dictionary.common.consultation}
          </Link>

          <Link
            href={`/${lang}/cart`}
            className="relative inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition-colors hover:bg-slate-50"
          >
            <ShoppingBag className="h-4 w-4" />
            {dictionary.common.cart}
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-primary-600 px-1.5 text-xs font-bold text-white">
              {totalItems}
            </span>
          </Link>

          <LanguageSwitcher currentLocale={lang} />
        </div>

        <button
          type="button"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm lg:hidden"
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? "Close navigation" : "Open navigation"}
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-white/50 bg-white/95 transition-all lg:hidden",
          isMobileMenuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 overflow-hidden opacity-0"
        )}
      >
        <div className="container-shell flex flex-col gap-6 py-6">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.key}
                href={buildLocalePath(lang, link.href)}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900"
              >
                {dictionary.nav[link.key]}
              </Link>
            ))}
          </nav>

          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/[^\d+]/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900"
            >
              <PhoneCall className="h-4 w-4" />
              {dictionary.common.call}
            </a>
            <Link
              href="https://wa.me/77001234567"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              {dictionary.common.consultation}
            </Link>
          </div>

          <LanguageSwitcher currentLocale={lang} className="w-full justify-center" />
        </div>
      </div>
    </header>
  );
}
