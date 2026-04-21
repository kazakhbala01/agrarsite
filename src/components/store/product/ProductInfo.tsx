import { Star } from "lucide-react";
import * as React from "react";

import { Badge } from "@/components/store/common/Badge";
import { formatPrice, getDiscountPercentage, getLocalizedField } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ProductInfo({ product, lang, dictionary }: any) {
  const name = getLocalizedField(product, "name", lang);
  const shortDesc = getLocalizedField(product, "shortDesc", lang);
  const description = getLocalizedField(product, "desc", lang);
  const price = Number(product.price);
  const oldPrice = product.oldPrice ? Number(product.oldPrice) : null;
  const discount = getDiscountPercentage(price, oldPrice || 0);

  return (
    <div className="flex flex-col">
      {product.category && (
        <span className="text-sm font-medium text-slate-500 mb-2">
          {getLocalizedField(product.category, "name", lang)}
        </span>
      )}
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight mb-4 leading-tight">
        {name}
      </h1>

      <div className="flex flex-wrap items-center gap-4 mb-6">
        <div className="flex items-center gap-1 text-amber-400">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < Math.round(Number(product.rating || 0))
                  ? "fill-current"
                  : "text-slate-200"
              }`}
            />
          ))}
          <span className="text-sm text-slate-500 ml-2">
            ({product.reviewCount || 0} {dictionary?.reviews || "отзывов"})
          </span>
        </div>
        <span className="text-sm text-slate-500 hidden sm:inline-block">•</span>
        <span className="text-sm text-slate-500">
          Арт: <span className="font-medium text-slate-700">{product.sku}</span>
        </span>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl font-bold text-slate-900">
          {formatPrice(price)}
        </span>
        {oldPrice && (
          <span className="text-xl text-slate-400 line-through decoration-1">
            {formatPrice(oldPrice)}
          </span>
        )}
        {discount > 0 && <Badge variant="sale">-{discount}%</Badge>}
      </div>

      <div className="prose prose-sm text-slate-600 mb-8 border-b border-slate-100 pb-8">
        <p>
          {shortDesc ||
            (description && description.length > 150
              ? description.substring(0, 150) + "..."
              : description)}
        </p>
      </div>
    </div>
  );
}
