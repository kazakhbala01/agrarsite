import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  lang: string;
  className?: string;
}

export function Breadcrumbs({ items, lang, className }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex items-center text-sm", className)}
    >
      <ol className="flex items-center flex-wrap gap-1 md:gap-2 text-slate-500">
        <li>
          <Link
            href={`/${lang}`}
            className="flex items-center hover:text-primary transition-colors p-1"
          >
            <Home className="h-4 w-4" />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.href} className="flex items-center">
              <ChevronRight className="h-4 w-4 mx-1 flex-shrink-0 text-slate-400" />
              {isLast ? (
                <span
                  className="text-slate-900 font-medium line-clamp-1 truncate block max-w-[150px] sm:max-w-none"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-primary transition-colors line-clamp-1 block truncate max-w-[150px] sm:max-w-none"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
