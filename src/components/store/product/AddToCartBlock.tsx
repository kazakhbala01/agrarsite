"use client";

import { Minus, Plus, ShoppingCart } from "lucide-react";
import * as React from "react";

import { getLocalizedField } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function AddToCartBlock({ product, lang, dictionary }: any) {
  const [quantity, setQuantity] = React.useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const stock = product.stock || 0;
  const name = getLocalizedField(product, "name", lang);

  const handleMinus = () => setQuantity((q) => Math.max(1, q - 1));
  const handlePlus = () => setQuantity((q) => Math.min(stock, q + 1));

  const handleAdd = () => {
    addItem({
      id: product.id,
      productId: product.id,
      name,
      price: Number(product.price),
      oldPrice: product.oldPrice ? Number(product.oldPrice) : undefined,
      image:
        product.images?.[0]?.url ||
        "https://images.unsplash.com/photo-1592982537447-6f2a6a0a38b1?auto=format&fit=crop&q=80&w=400",
      quantity,
      stock,
    });
  };

  return (
    <div className="flex flex-col gap-4 p-6 lg:p-8 card-surface mb-8">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-700">
          {dictionary?.quantity || "Количество"}
        </span>
        {stock > 0 ? (
          <span className="text-sm text-green-600 font-medium">
            В наличии ({stock} {product.unit || "шт"})
          </span>
        ) : (
          <span className="text-sm text-red-500 font-medium">
            Нет в наличии
          </span>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-2">
        <div className="flex items-center justify-between border border-slate-200/60 rounded-full bg-slate-50/50 h-[52px] w-full sm:w-36 px-2 shadow-inner">
          <button
            onClick={handleMinus}
            disabled={quantity <= 1 || stock === 0}
            className="p-2 text-slate-500 hover:text-slate-900 disabled:opacity-50"
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="font-semibold text-slate-900 w-8 text-center">
            {quantity}
          </span>
          <button
            onClick={handlePlus}
            disabled={quantity >= stock || stock === 0}
            className="p-2 text-slate-500 hover:text-slate-900 disabled:opacity-50"
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <button
          onClick={handleAdd}
          disabled={stock === 0}
          className="flex-1 flex items-center justify-center gap-2 bg-slate-900 text-white h-[52px] rounded-full font-semibold hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-md shadow-slate-900/10 focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          <ShoppingCart className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:rotate-3" />
          {dictionary?.addToCart || "В корзину"}
        </button>
      </div>
    </div>
  );
}
