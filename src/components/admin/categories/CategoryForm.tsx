"use client";

import { ArrowLeft, Loader2, Save } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";
import { slugify } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function CategoryForm({ initialData, categories }: { initialData?: any; categories?: any[] }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<"ru" | "kk" | "en">("ru");

  const [formData, setFormData] = React.useState({
    nameRu: initialData?.nameRu || "",
    nameKk: initialData?.nameKk || "",
    nameEn: initialData?.nameEn || "",
    slug: initialData?.slug || "",
    descRu: initialData?.descRu || "",
    descKk: initialData?.descKk || "",
    descEn: initialData?.descEn || "",
    icon: initialData?.icon || "",
    image: initialData?.image || "",
    parentId: initialData?.parentId || "",
    sortOrder: initialData?.sortOrder || 0,
    isActive: initialData?.isActive ?? true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const checked = type === "checkbox" ? (e.target as any).checked : undefined;
    
    setFormData((prev) => {
      const newData = { ...prev, [name]: type === "checkbox" ? checked : value };
      
      // Auto-generate slug from ru name if slug is empty or it's a new category
      if (name === "nameRu" && !initialData) {
        newData.slug = slugify(value);
      }
      
      return newData;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const url = initialData 
        ? `/api/admin/categories/${initialData.id}` 
        : `/api/admin/categories`;
      
      const res = await fetch(url, {
        method: initialData ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Ошибка при сохранении");
      }

      router.push("/admin/categories");
      router.refresh();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/categories"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {initialData ? "Редактирование категории" : "Новая категория"}
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/categories"
            className="rounded-xl border border-slate-200 bg-white px-6 py-2.5 font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Отмена
          </Link>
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
            <h2 className="text-lg font-bold text-slate-900 mb-6">Основная информация</h2>
            
            <div className="border-b border-slate-200 mb-6 flex gap-4">
               {["ru", "kk", "en"].map((lang) => (
                  <button
                     key={lang}
                     type="button"
                     onClick={() => setActiveTab(lang as any)}
                     className={`pb-3 px-1 text-sm font-semibold uppercase tracking-wider border-b-2 transition-colors ${
                        activeTab === lang ? "border-primary text-primary" : "border-transparent text-slate-400 hover:text-slate-600"
                     }`}
                  >
                     {lang}
                  </button>
               ))}
            </div>

            <div className="space-y-5">
               {activeTab === "ru" && (
                 <>
                   <div>
                     <label className="mb-1.5 block text-sm font-semibold text-slate-700 font-medium">Название (RU) *</label>
                     <input
                       type="text"
                       name="nameRu"
                       required
                       value={formData.nameRu}
                       onChange={handleChange}
                       className="w-full rounded-xl border border-slate-300 px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                     />
                   </div>
                   <div>
                     <label className="mb-1.5 block text-sm text-slate-700 font-medium">Описание (RU)</label>
                     <textarea
                       name="descRu"
                       rows={4}
                       value={formData.descRu}
                       onChange={handleChange}
                       className="w-full rounded-xl border border-slate-300 px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                     />
                   </div>
                 </>
               )}
               {activeTab === "kk" && (
                 <>
                   <div>
                     <label className="mb-1.5 block text-sm text-slate-700 font-medium">Название (KK)</label>
                     <input
                       type="text"
                       name="nameKk"
                       value={formData.nameKk}
                       onChange={handleChange}
                       className="w-full rounded-xl border border-slate-300 px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                     />
                   </div>
                   <div>
                     <label className="mb-1.5 block text-sm text-slate-700 font-medium">Описание (KK)</label>
                     <textarea
                       name="descKk"
                       rows={4}
                       value={formData.descKk}
                       onChange={handleChange}
                       className="w-full rounded-xl border border-slate-300 px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                     />
                   </div>
                 </>
               )}
               {activeTab === "en" && (
                 <>
                   <div>
                     <label className="mb-1.5 block text-sm text-slate-700 font-medium">Название (EN)</label>
                     <input
                       type="text"
                       name="nameEn"
                       value={formData.nameEn}
                       onChange={handleChange}
                       className="w-full rounded-xl border border-slate-300 px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                     />
                   </div>
                   <div>
                     <label className="mb-1.5 block text-sm text-slate-700 font-medium">Описание (EN)</label>
                     <textarea
                       name="descEn"
                       rows={4}
                       value={formData.descEn}
                       onChange={handleChange}
                       className="w-full rounded-xl border border-slate-300 px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                     />
                   </div>
                 </>
               )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-5">Настройки</h2>
            
            <div className="space-y-5">
               <div>
                  <label className="mb-1.5 block text-sm text-slate-700 font-medium">Slug (URL) *</label>
                  <input
                    type="text"
                    name="slug"
                    required
                    value={formData.slug}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 font-mono text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
               </div>

               <div>
                 <label className="mb-1.5 block text-sm text-slate-700 font-medium">Родительская категория</label>
                 <select
                   name="parentId"
                   value={formData.parentId}
                   onChange={handleChange}
                   className="w-full rounded-xl border border-slate-300 px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 font-medium bg-white"
                 >
                   <option value="">Нет (Корневая)</option>
                   {categories?.map((cat) => (
                     <option key={cat.id} value={cat.id}>{cat.nameRu}</option>
                   ))}
                 </select>
               </div>

               <div className="flex gap-4">
                 <div className="flex-1">
                   <label className="mb-1.5 block text-sm text-slate-700 font-medium">Порядок</label>
                   <input
                     type="number"
                     name="sortOrder"
                     value={formData.sortOrder}
                     onChange={handleChange}
                     className="w-full rounded-xl border border-slate-300 px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 font-medium"
                   />
                 </div>
                 <div className="flex-1">
                   <label className="mb-1.5 block text-sm text-slate-700 font-medium">Icon Name</label>
                   <input
                     type="text"
                     name="icon"
                     placeholder="e.g. Leaf"
                     value={formData.icon}
                     onChange={handleChange}
                     className="w-full rounded-xl border border-slate-300 px-4 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 font-medium"
                   />
                 </div>
               </div>

               <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <label className="text-sm font-semibold text-slate-700">Активна</label>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                       type="checkbox" 
                       name="isActive" 
                       className="sr-only peer" 
                       checked={formData.isActive}
                       onChange={handleChange}
                    />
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
