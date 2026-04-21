"use client";

import * as React from "react";
import Link from "next/link";

export function BannersCarousel({ banners }: { banners: any[] }) {
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  if (!banners || banners.length === 0) return null;

  const b = banners[current];
  const title = b.titleRu || b.titleEn || "";
  const subtitle = b.subtitleRu || b.subtitleEn || "";
  const btnTxt = b.buttonTextRu || b.buttonTextEn || "";

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 0 }}>
      {banners.map((banner, i) => (
        <div key={banner.id} className={`absolute inset-0 transition-all duration-[1500ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] ${i === current ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}>
          <img src={banner.imageDesktop} alt={banner.titleRu || "Promo"} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
        </div>
      ))}
      <div className="absolute inset-0 p-8 flex flex-col justify-end text-white pb-16 md:pb-20 px-8 md:px-16 z-10 max-w-4xl">
         {subtitle && <p className="text-lg md:text-xl font-bold text-white/90 uppercase tracking-[0.2em] mb-4 drop-shadow-sm">{subtitle}</p>}
         {title && <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8 leading-[1.1] tracking-tight drop-shadow-md">{title}</h2>}
         {b.link && btnTxt && (
           <Link href={b.link} className="bg-white text-slate-950 px-8 py-4 rounded-full font-bold text-sm w-fit transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-black/10">
              {btnTxt}
           </Link>
         )}
      </div>
      
      {banners.length > 1 && (
         <div className="absolute bottom-6 md:bottom-8 left-8 md:left-16 flex gap-2 z-10">
            {banners.map((_, i) => (
               <button key={i} onClick={() => setCurrent(i)} className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'bg-white w-10 shadow-sm' : 'bg-white/40 hover:bg-white/70 w-4'}`} aria-label={`Slide ${i+1}`} />
            ))}
         </div>
      )}
    </div>
  );
}
