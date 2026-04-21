"use client";

import { Edit, Image as ImageIcon, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function BannersGrid({ banners }: { banners: any[] }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = React.useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Удалить баннер безвозвратно?")) return;
    
    setIsDeleting(id);
    try {
      const res = await fetch(`/api/admin/banners/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Ошибка при удалении");
      router.refresh();
    } catch (error) {
      alert("Ошибка сети.");
    } finally {
      setIsDeleting(null);
    }
  };

  if (banners.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-12 text-center text-slate-500">
        <ImageIcon className="mb-4 h-16 w-16 text-slate-300" />
        <h3 className="mb-2 text-lg font-bold text-slate-900">Баннеров нет</h3>
        <p className="text-sm">Список баннеров пуст. Добавьте баннер для главной страницы.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {banners.map((banner) => (
         <div key={banner.id} className={`group relative rounded-3xl border ${banner.isActive ? 'border-slate-200 shadow-sm' : 'border-slate-200 opacity-60'} bg-white overflow-hidden transition-all hover:shadow-md`}>
            <div className="aspect-[21/9] bg-slate-100 relative">
               <img src={banner.imageDesktop} alt="Banner" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <Link href={`/admin/banners/${banner.id}/edit`} className="bg-white text-slate-900 p-3 rounded-full hover:bg-slate-100 transition-transform hover:scale-110 active:scale-95 shadow-sm">
                     <Edit className="h-5 w-5" />
                  </Link>
                  <button onClick={() => handleDelete(banner.id)} disabled={isDeleting === banner.id} className="bg-red-500 text-white p-3 rounded-full hover:bg-red-600 transition-transform hover:scale-110 active:scale-95 shadow-sm disabled:opacity-50">
                     <Trash2 className="h-5 w-5" />
                  </button>
               </div>
            </div>
            <div className="p-5">
               <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-900 line-clamp-1">{banner.titleRu || "Без заголовка"}</h3>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider ${banner.isActive ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                     {banner.isActive ? "Активен" : "Скрыт"}
                  </span>
               </div>
               <p className="text-xs text-slate-500 mb-4 font-mono">Порядок: {banner.sortOrder} • Место: {banner.position}</p>
            </div>
         </div>
      ))}
    </div>
  );
}
