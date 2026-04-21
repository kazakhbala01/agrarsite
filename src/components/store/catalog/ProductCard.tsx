"use client";

import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";

import { Badge } from "@/components/store/common/Badge";
import { formatPrice, getDiscountPercentage, getLocalizedField } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ProductCard({ product, lang, dictionary }: any) {
  const addItem = useCartStore((state) => state.addItem);
  const name = getLocalizedField(product, "name", lang);
  const price = Number(product.price);
  const oldPrice = product.oldPrice ? Number(product.oldPrice) : null;
  const discount = getDiscountPercentage(price, oldPrice || 0);

  // We take the first image if array is present
  const imageUrl =
    product.images && product.images.length > 0
      ? product.images[0].url
      : "https://images.unsplash.com/photo-1592982537447-6f2a6a0a38b1?auto=format&fit=crop&q=80&w=400";

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link click
    e.stopPropagation();
    
    addItem({
      id: product.id,
      productId: product.id,
      name,
      price,
      oldPrice: oldPrice || undefined,
      image: imageUrl,
      quantity: 1,
      stock: product.stock || 10, // fallback if not properly seeded
    });
  };

  return (
    <Link
      href={`/${lang}/catalog/${product.slug}`}
      className="group relative flex flex-col rounded-3xl bg-white/80 backdrop-blur-md border border-slate-200/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 hover:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
    >
      {/* Badges */}
      <div className="absolute left-4 top-4 z-10 flex flex-col gap-1.5 items-start">
        {discount > 0 && <Badge variant="sale">-{discount}%</Badge>}
        {product.badges?.includes("new") && <Badge variant="new">Новинка</Badge>}
        {product.badges?.includes("popular") && <Badge variant="hit">Хит</Badge>}
        {product.stock <= 0 && <Badge variant="secondary">Нет в наличии</Badge>}
      </div>

      {/* Image container */}
      <div className="relative aspect-square mb-5 overflow-hidden rounded-2xl bg-white border border-slate-100">
        <Image
          src={imageUrl}
          alt={name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1">
        {product.category && (
          <span className="text-xs font-medium text-slate-500 mb-2">
            {getLocalizedField(product.category, "name", lang)}
          </span>
        )}
        <h3 className="text-sm font-medium text-slate-900 line-clamp-2 md:text-base flex-1">
          {name}
        </h3>
        
        {/* Rating could be added here */}

        <div className="mt-4 flex items-end justify-between items-center gap-2">
          <div className="flex flex-col">
            {oldPrice && (
              <span className="text-xs text-slate-400 line-through">
                {formatPrice(oldPrice)}
              </span>
            )}
            <span className="text-lg font-bold text-slate-900 leading-none">
              {formatPrice(price)}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-white transition-all hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed z-10 relative shadow-md shadow-slate-900/10"
            aria-label={dictionary?.addToCart || "Add to cart"}
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Link>
  );
}
