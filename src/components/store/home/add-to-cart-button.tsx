"use client";

import { ShoppingBag } from "lucide-react";
import { startTransition, useState } from "react";

import { useCartStore } from "@/stores/cart-store";
import { cn } from "@/lib/utils";
import type { CartItem } from "@/types";

type AddToCartButtonProps = {
  item: CartItem;
  label: string;
  addedLabel: string;
};

export function AddToCartButton({
  item,
  label,
  addedLabel,
}: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    startTransition(() => {
      addItem(item);
      setIsAdded(true);
      window.setTimeout(() => setIsAdded(false), 1400);
    });
  };

  return (
    <button
      type="button"
      onClick={handleAdd}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors",
        isAdded
          ? "bg-primary-100 text-primary-800"
          : "bg-slate-950 text-white hover:bg-slate-800"
      )}
    >
      <ShoppingBag className="h-4 w-4" />
      {isAdded ? addedLabel : label}
    </button>
  );
}
