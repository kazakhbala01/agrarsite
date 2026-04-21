"use client";

import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import * as React from "react";

export interface CatalogSearchProps {
  placeholder?: string;
}

export function CatalogSearch({ placeholder = "Search..." }: CatalogSearchProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  
  const initialSearch = searchParams.get("search") || "";
  const [query, setQuery] = React.useState(initialSearch);
  const [isPending, startTransition] = React.useTransition();

  const handleSearch = React.useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams);
      if (value) {
        params.set("search", value);
      } else {
        params.delete("search");
      }
      params.delete("page");
      
      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
      });
    },
    [pathname, router, searchParams]
  );

  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (query !== (searchParams.get("search") || "")) {
        handleSearch(query);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query, handleSearch, searchParams]);

  React.useEffect(() => {
    setQuery(searchParams.get("search") || "");
  }, [searchParams]);

  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
        <Search className="h-4 w-4" />
      </div>
      <input
        type="text"
        className="field-shell block w-full py-3 pl-11 pr-10 text-sm placeholder:text-slate-400 focus-ring transition-all"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 focus:outline-none"
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      )}
      {isPending && (
        <div className="absolute right-10 top-1/2 -translate-y-1/2 pointer-events-none">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      )}
    </div>
  );
}
