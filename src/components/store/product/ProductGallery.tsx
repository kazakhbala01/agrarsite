"use client";

import Image from "next/image";
import * as React from "react";

import { cn } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ProductGallery({ images }: { images: any[] }) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const mainImage =
    images && images.length > 0
      ? images[activeIndex].url
      : "https://images.unsplash.com/photo-1592982537447-6f2a6a0a38b1?auto=format&fit=crop&q=80&w=800";

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-slate-50 border border-slate-100 shadow-sm">
        <Image
          src={mainImage}
          alt="Product image"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      {images && images.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((img, idx) => (
            <button
              key={img.id || idx}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all",
                activeIndex === idx
                  ? "border-primary"
                  : "border-transparent opacity-70 hover:opacity-100 hover:border-slate-300"
              )}
              aria-label={`View image ${idx + 1}`}
            >
              <Image
                src={img.url}
                alt="Thumbnail"
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
