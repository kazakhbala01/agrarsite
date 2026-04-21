import Link from "next/link";
import { Star, Image as ImageIcon, ArrowRight } from "lucide-react";

import type { Locale } from "@/lib/constants";
import {
  formatPrice,
  getDiscountPercentage,
  getLocalizedField,
  getStockStatus,
} from "@/lib/utils";

import { AddToCartButton } from "./add-to-cart-button";

type FeaturedProductsSectionProps = {
  lang: Locale;
  products: any[];
  dictionary: {
    eyebrow: string;
    title: string;
    description: string;
  };
  productDictionary: {
    addToCart: string;
    added: string;
    reviewsLabel: string;
    stock: {
      in: string;
      low: string;
      out: string;
    };
    badges: Record<string, string>;
  };
};

function getStockLabel(
  status: ReturnType<typeof getStockStatus>,
  stock: FeaturedProductsSectionProps["productDictionary"]["stock"]
) {
  switch (status) {
    case "in_stock":
      return stock.in;
    case "low":
      return stock.low;
    default:
      return stock.out;
  }
}

export function FeaturedProductsSection({
  lang,
  products,
  dictionary,
  productDictionary,
}: FeaturedProductsSectionProps) {
  return (
    <section className="section-padding pt-0">
      <div className="container-shell space-y-10">
        <div className="max-w-3xl space-y-4">
          <span className="section-kicker">{dictionary.eyebrow}</span>
          <h2 className="section-title text-slate-950">{dictionary.title}</h2>
          <p className="section-lead">{dictionary.description}</p>
        </div>

        <div className="grid gap-5 xl:grid-cols-3">
          {products.map((product) => {
            const stockStatus = getStockStatus(product.stock);
            const discount = product.oldPrice
              ? getDiscountPercentage(product.price, product.oldPrice)
              : 0;
            const imageUrl = product.images?.[0]?.url;

            return (
              <article
                key={product.slug}
                className="card-surface flex h-full flex-col overflow-hidden group/card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <Link href={`/${lang}/catalog/${product.slug}`} className="relative overflow-hidden border-b border-slate-100 px-6 py-6 h-48 flex items-center justify-center bg-white">
                  {imageUrl ? (
                     <img src={imageUrl} alt={product.nameRu} className="max-h-full max-w-full object-contain group-hover/card:scale-110 transition-transform duration-500" />
                  ) : (
                     <div className="flex flex-col items-center justify-center text-slate-300">
                        <ImageIcon className="h-12 w-12" />
                        <span className="text-xs mt-2 font-medium">Нет фото</span>
                     </div>
                  )}

                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    {(product.badges || []).map((badge: string) => (
                      <span
                        key={badge}
                        className="rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary-800 text-center"
                      >
                        {productDictionary.badges[badge] || badge}
                      </span>
                    ))}
                    {discount > 0 ? (
                      <span className="rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent-600 text-center shadow-sm">
                        -{discount}%
                      </span>
                    ) : null}
                  </div>
                </Link>

                <div className="flex flex-1 flex-col gap-5 px-6 py-6">
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      {product.brand || product.category?.nameRu || "Без бренда"}
                    </div>
                    <h3 className="font-heading text-2xl font-bold tracking-tight text-slate-950">
                      {getLocalizedField(product, "name", lang)}
                    </h3>
                    <p className="text-sm leading-7 text-slate-500 line-clamp-2">
                       {getLocalizedField(product, "shortDesc", lang) || getLocalizedField(product, "desc", lang) || "Описание отсутствует"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Star className="h-4 w-4 fill-accent-500 text-accent-500" />
                    <span>{(product.rating || 5.0).toFixed(1)}</span>
                    <span>·</span>
                    <span>
                      {product.reviewCount || 0} {productDictionary.reviewsLabel}
                    </span>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
                    <span
                      className={
                        stockStatus === "in_stock"
                          ? "font-semibold text-primary-700"
                          : stockStatus === "low"
                            ? "font-semibold text-accent-600"
                            : "font-semibold text-danger-600"
                      }
                    >
                      {getStockLabel(stockStatus, productDictionary.stock)}
                    </span>
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-4">
                    <div>
                      <div className="font-heading text-3xl font-black text-slate-950">
                        {formatPrice(Number(product.price))}
                      </div>
                      {product.oldPrice ? (
                        <div className="text-sm text-slate-400 line-through">
                          {formatPrice(Number(product.oldPrice))}
                        </div>
                      ) : null}
                    </div>

                    <AddToCartButton
                      item={{
                        id: product.slug,
                        slug: product.slug,
                        name: getLocalizedField(product, "name", lang),
                        price: Number(product.price),
                        quantity: 1,
                        image: imageUrl || "",
                        unit: product.unit || "шт.",
                        stock: product.stock || 0,
                      }}
                      label={productDictionary.addToCart}
                      addedLabel={productDictionary.added}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
