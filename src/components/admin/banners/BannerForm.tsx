"use client";

import { ArrowLeft, Loader2, Save } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function BannerForm({ initialData }: { initialData?: any }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);

  const [formData, setFormData] = React.useState({
    titleRu: initialData?.titleRu || "",
    subtitleRu: initialData?.subtitleRu || "",
    buttonTextRu: initialData?.buttonTextRu || "",
    imageDesktop: initialData?.imageDesktop || "",
    link: initialData?.link || "",
    position: initialData?.position || "hero",
    sortOrder: initialData?.sortOrder || 0,
    isActive: initialData?.isActive ?? true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const checked = type === "checkbox" ? (e.target as any).checked : undefined;
    
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const url = initialData 
        ? `/api/admin/banners/${initialData.id}` 
        : `/api/admin/banners`;
      
      const res = await fetch(url, {
        method: initialData ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Ошибка при сохранении");
      }

      router.push("/admin/banners");
      router.refresh();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sticky top-16 z-10 bg-slate-50/80 pt-4 pb-4 border-b border-slate-200 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/banners"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {initialData ? "Редактирование баннера" : "Новый баннер"}
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 font-semibold text-white shadow-sm transition-all hover:bg-primary/90 hover:shadow-md disabled:opacity-70"
          >
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
            Сохранить
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="md:col-span-2 space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
               <h2 className="text-lg font-bold text-slate-900 mb-6">Контент (RU)</h2>
               
               <div className="space-y-5">
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-slate-700">Заголовок</label>
                    <input type="text" name="titleRu" value={formData.titleRu} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20 font-medium" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-slate-700">Подзаголовок</label>
                    <input type="text" name="subtitleRu" value={formData.subtitleRu} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20 font-medium" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                       <label className="mb-1.5 block text-sm font-bold text-slate-700">Текст кнопки</label>
                       <input type="text" name="buttonTextRu" value={formData.buttonTextRu} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20 font-medium" />
                     </div>
                     <div>
                       <label className="mb-1.5 block text-sm font-bold text-slate-700">Ссылка (URL)</label>
                       <input type="text" name="link" placeholder="Напр. /catalog/new" value={formData.link} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20 font-medium font-mono text-sm" />
                     </div>
                  </div>
               </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
               <h2 className="text-lg font-bold text-slate-900 mb-6">Изображение (URL)</h2>
               <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">Desktop * (Рекомендуется 1920x600)</label>
                  <input type="text" name="imageDesktop" required value={formData.imageDesktop} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20 font-medium font-mono text-sm mb-4" />
                  
                  {formData.imageDesktop && (
                     <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 aspect-[21/9]">
                        <img src={formData.imageDesktop} alt="Preview" className="w-full h-full object-cover" />
                     </div>
                  )}
               </div>
            </div>
         </div>

         <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
               <h2 className="text-lg font-bold text-slate-900 mb-5">Настройки</h2>
               <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-slate-700">Размещение</label>
                    <select name="position" value={formData.position} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-3 font-semibold focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white">
                      <option value="hero">Главная (Hero слайдер)</option>
                      <option value="catalog">Каталог (Сверху)</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-slate-700">Сортировка</label>
                    <input type="number" name="sortOrder" value={formData.sortOrder} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-3 font-semibold focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                     <label className="text-sm font-bold text-slate-700">Показывать</label>
                     <label className="relative inline-flex items-center cursor-pointer">
                       <input type="checkbox" name="isActive" className="sr-only peer" checked={formData.isActive} onChange={handleChange} />
                       <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                     </label>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </form>
  );
}
