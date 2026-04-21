import Link from "next/link";
import { iconMap } from "@/lib/icon-map";
import { getLocalizedField } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

type CategoriesSectionProps = {
  lang: Locale;
  categories: any[];
  dictionary: {
    eyebrow: string;
    title: string;
    description: string;
  };
};

export function CategoriesSection({
  lang,
  categories,
  dictionary,
}: CategoriesSectionProps) {
  return (
    <section id="categories" className="section-padding pt-0">
      <div className="container-shell space-y-10">
        <div className="max-w-3xl space-y-4">
          <span className="section-kicker">{dictionary.eyebrow}</span>
          <h2 className="section-title text-slate-950">{dictionary.title}</h2>
          <p className="section-lead">{dictionary.description}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => {
             // @ts-ignore
            const Icon = category.icon ? iconMap[category.icon] : null;

            return (
              <Link
                key={category.slug}
                href={`/${lang}/catalog?category=${category.slug}`}
                className="card-surface group relative overflow-hidden px-6 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(34,197,94,0.08),_transparent_58%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative flex h-full flex-col gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-primary-700 transition-transform duration-300 group-hover:scale-110">
                    {Icon ? <Icon className="h-6 w-6" /> : null}
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-heading text-2xl font-bold tracking-tight text-slate-950">
                      {getLocalizedField(category, "name", lang)}
                    </h3>
                    <p className="text-sm leading-7 text-slate-500">
                      {getLocalizedField(category, "desc", lang)}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
