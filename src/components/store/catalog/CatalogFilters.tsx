"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Filter, X } from "lucide-react";

import { getLocalizedField } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function CatalogFilters({ categories, dictionary, lang }: any) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isOpen, setIsOpen] = React.useState(false);

  const activeCategory = searchParams.get("category");
  const inStock = searchParams.get("inStock") === "true";
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";

  const updateFilters = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams);
    
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    params.delete("page"); // Reset page when filters change
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handlePriceSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const min = formData.get("minPrice") as string;
    const max = formData.get("maxPrice") as string;
    
    updateFilters({ minPrice: min || null, maxPrice: max || null });
  };

  const FiltersContent = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-4">{dictionary.categories || "Категории"}</h3>
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => updateFilters({ category: null })}
              className={`text-sm w-full text-left transition-colors ${
                !activeCategory ? "text-primary font-medium" : "text-slate-600 hover:text-primary"
              }`}
            >
              {dictionary.allProducts || "Все товары"}
            </button>
          </li>
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {categories.map((category: any) => (
            <li key={category.id}>
              <button
                onClick={() => updateFilters({ category: category.slug })}
                className={`text-sm w-full text-left transition-colors ${
                  activeCategory === category.slug
                    ? "text-primary font-medium"
                    : "text-slate-600 hover:text-primary"
                }`}
              >
                {getLocalizedField(category, "name", lang)}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price */}
      <div>
         <h3 className="text-sm font-semibold text-slate-900 mb-4">{dictionary.price || "Цена"}</h3>
         <form onSubmit={handlePriceSubmit} className="flex items-center gap-2">
            <input 
              type="number" 
              name="minPrice" 
              placeholder={dictionary.min || "От"} 
              defaultValue={minPrice}
              className="w-full text-sm field-shell !py-2 !px-3" 
            />
            <span className="text-slate-400">-</span>
            <input 
              type="number" 
              name="maxPrice" 
              placeholder={dictionary.max || "До"} 
              defaultValue={maxPrice}
              className="w-full text-sm field-shell !py-2 !px-3" 
            />
            <button type="submit" className="sr-only">Apply</button>
         </form>
      </div>

      {/* Checkboxes */}
      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-4">{dictionary.availability || "Наличие"}</h3>
        <label className="flex items-center gap-2 cursor-pointer">
          <input 
            type="checkbox" 
            checked={inStock}
            onChange={(e) => updateFilters({ inStock: e.target.checked ? "true" : null })}
            className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4"
          />
          <span className="text-sm text-slate-600">{dictionary.inStockOnly || "В наличии"}</span>
        </label>
      </div>
    </div>
  );

  return (
    <>
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 w-full justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
        >
          <Filter className="h-4 w-4" />
          {dictionary.filters || "Фильтры"}
        </button>
      </div>

      <div className={`lg:block ${isOpen ? "block" : "hidden"}`}>
        <div className="lg:sticky lg:top-[120px] card-surface p-6 lg:px-7 lg:py-8 mb-6">
          <div className="flex items-center justify-between lg:hidden mb-4 pb-4 border-b">
            <h2 className="font-semibold text-slate-900">{dictionary.filters || "Фильтры"}</h2>
            <button onClick={() => setIsOpen(false)} aria-label="Close filters">
              <X className="h-5 w-5 text-slate-400" />
            </button>
          </div>
          
          <FiltersContent />
        </div>
      </div>
    </>
  );
}
