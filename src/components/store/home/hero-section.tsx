import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, Headphones } from "lucide-react";

import type { Locale } from "@/lib/constants";
import { buildLocalePath } from "@/lib/utils";
import { BannersCarousel } from "./banners-carousel";

type HeroSectionProps = {
  lang: Locale;
  banners?: any[];
  categoryCount: number;
  productCount: number;
  dictionary: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    summary: {
      categoriesLabel: string;
      productsLabel: string;
      focusLabel: string;
      focusValue: string;
    };
    stats: Array<{
      value: string;
      label: string;
    }>;
  };
};

export function HeroSection({
  lang,
  banners = [],
  categoryCount,
  productCount,
  dictionary,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-50/60 via-white to-white pointer-events-none" />

      <div className="container-shell relative py-12 lg:py-20">
        {banners.length > 0 ? (
          <div className="grid gap-10 lg:gap-16 lg:grid-cols-[1fr_1.1fr] items-center">
            {/* Left: Text Content */}
            <div className="space-y-8 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-100/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary-700">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-500 animate-pulse" />
                {dictionary.eyebrow}
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-slate-950 tracking-tight leading-[1.1]">
                {dictionary.title}
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                {dictionary.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  href={`/${lang}/catalog`}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-all hover:scale-105 active:scale-95"
                >
                  {dictionary.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="https://wa.me/77001234567"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white px-8 py-4 text-sm font-semibold text-slate-700 transition-all hover:bg-slate-50 hover:border-slate-300"
                >
                  {dictionary.secondaryCta}
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-6 pt-4 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-primary-600" />
                  <span className="font-medium">Гарантия качества</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-primary-600" />
                  <span className="font-medium">Доставка по РК</span>
                </div>
                <div className="flex items-center gap-2">
                  <Headphones className="h-5 w-5 text-primary-600" />
                  <span className="font-medium">Поддержка 24/7</span>
                </div>
              </div>
            </div>

            {/* Right: Banner Carousel */}
            <div className="relative order-1 lg:order-2">
              <div className="relative min-h-[400px] lg:min-h-[520px] w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-slate-900/10 border border-slate-200/40">
                <BannersCarousel banners={banners} />
              </div>
              {/* Decorative blobs */}
              <div className="absolute -top-8 -right-8 h-40 w-40 rounded-full bg-primary-200/30 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-accent-200/30 blur-3xl pointer-events-none" />
            </div>
          </div>
        ) : (
          /* Fallback when no banners */
          <div className="text-center max-w-4xl mx-auto space-y-8 py-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-100/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary-700">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-500 animate-pulse" />
              {dictionary.eyebrow}
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-950 tracking-tight leading-[1.08]">
              {dictionary.title} <span className="gradient-text">AgroElite</span>
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
              {dictionary.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                href={`/${lang}/catalog`}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-all hover:scale-105 active:scale-95"
              >
                {dictionary.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 pt-12 border-t border-slate-200/60">
          {dictionary.stats.map((stat, i) => (
            <div key={i} className="text-center sm:text-left">
              <div className="text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight">
                {stat.value}
              </div>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
