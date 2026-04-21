"use client";

import { ArrowLeft, Loader2, Save, Plus, Trash2, GripVertical, PackageOpen, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";
import { slugify } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ProductForm({ initialData, categories }: { initialData?: any; categories?: any[] }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<"ru" | "kk" | "en">("ru");
  const [activeSection, setActiveSection] = React.useState<"general" | "pricing" | "attributes" | "images">("general");

  const [formData, setFormData] = React.useState({
    nameRu: initialData?.nameRu || "",
    nameKk: initialData?.nameKk || "",
    nameEn: initialData?.nameEn || "",
    slug: initialData?.slug || "",
    sku: initialData?.sku || "",
    categoryId: initialData?.categoryId || "",
    brand: initialData?.brand || "",
    descRu: initialData?.descRu || "",
    descKk: initialData?.descKk || "",
    descEn: initialData?.descEn || "",
    shortDescRu: initialData?.shortDescRu || "",
    shortDescKk: initialData?.shortDescKk || "",
    shortDescEn: initialData?.shortDescEn || "",
    price: initialData?.price ? Number(initialData.price) : "",
    oldPrice: initialData?.oldPrice ? Number(initialData.oldPrice) : "",
    costPrice: initialData?.costPrice ? Number(initialData.costPrice) : "",
    stock: initialData?.stock || 0,
    lowStockAlert: initialData?.lowStockAlert || 5,
    unit: initialData?.unit || "шт",
    isActive: initialData?.isActive ?? true,
    isFeatured: initialData?.isFeatured ?? false,
    attributes: initialData?.attributes || [],
    images: initialData?.images || [],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const checked = type === "checkbox" ? (e.target as any).checked : undefined;
    
    setFormData((prev) => {
      const newData = { ...prev, [name]: type === "checkbox" ? checked : value };
      
      if (name === "nameRu" && !initialData) {
        newData.slug = slugify(value);
      }
      return newData;
    });
  };

  const addAttribute = () => {
     setFormData(prev => ({
        ...prev,
        attributes: [...prev.attributes, { nameRu: "", valueRu: "", sortOrder: prev.attributes.length }]
     }));
  };

  const addImageObject = () => {
     const url = prompt("Введите URL изображения:");
     if (url) {
        setFormData(prev => ({
           ...prev,
           images: [...prev.images, { url, sortOrder: prev.images.length }]
        }));
     }
  };

  const updateAttribute = (index: number, key: string, value: string) => {
     const newAttrs = [...formData.attributes];
     newAttrs[index][key] = value;
     setFormData({ ...formData, attributes: newAttrs });
  };

  const removeAttribute = (index: number) => {
     setFormData(prev => ({
        ...prev,
        attributes: prev.attributes.filter((_: any, i: number) => i !== index)
     }));
  };
  
  const removeImage = (index: number) => {
     setFormData(prev => ({
        ...prev,
        images: prev.images.filter((_: any, i: number) => i !== index)
     }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const url = initialData 
        ? `/api/admin/products/${initialData.id}` 
        : `/api/admin/products`;
      
      const res = await fetch(url, {
        method: initialData ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Ошибка при сохранении");
      }

      router.push("/admin/products");
      router.refresh();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
            href="/admin/products"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {initialData ? "Редактирование товара" : "Новый товар"}
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/products"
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

      <div className="flex flex-col md:flex-row gap-6">
         {/* Navigation Tabs (Vertical) */}
         <div className="w-full md:w-64 shrink-0 space-y-2">
            {[
               { id: "general", label: "Основное", icon: PackageOpen },
               { id: "pricing", label: "Цены и остатки", icon: Save },
               { id: "images", label: "Изображения", icon: ImageIcon },
               { id: "attributes", label: "Характеристики", icon: Plus },
            ].map((section) => (
               <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveSection(section.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-colors text-left ${activeSection === section.id ? "bg-white border-primary text-primary shadow-sm ring-1 ring-primary/20" : "text-slate-600 hover:bg-slate-200/50"}`}
               >
                  <section.icon className="h-4 w-4" />
                  {section.label}
               </button>
            ))}
            
            <div className="mt-8 pt-6 border-t border-slate-200 space-y-4 px-4">
              <div className="flex items-center justify-between">
                 <label className="text-sm font-bold text-slate-700">Опубликовать</label>
                 <label className="relative inline-flex items-center cursor-pointer">
                   <input type="checkbox" name="isActive" className="sr-only peer" checked={formData.isActive} onChange={handleChange} />
                   <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                 </label>
              </div>
              <div className="flex items-center justify-between">
                 <label className="text-sm font-bold text-slate-700">На главную</label>
                 <label className="relative inline-flex items-center cursor-pointer">
                   <input type="checkbox" name="isFeatured" className="sr-only peer" checked={formData.isFeatured} onChange={handleChange} />
                   <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                 </label>
              </div>
            </div>
         </div>

         {/* Form Context */}
         <div className="flex-1 rounded-3xl border border-slate-200 bg-white shadow-sm p-6 md:p-8 min-w-0">
            {activeSection === "general" && (
               <div className="space-y-6">
                  <div className="flex gap-4 border-b border-slate-200 pb-2">
                     {["ru", "kk", "en"].map((lang) => (
                        <button
                           key={lang}
                           type="button"
                           onClick={() => setActiveTab(lang as any)}
                           className={`pb-2 px-2 text-sm font-bold uppercase tracking-wider border-b-2 transition-colors ${activeTab === lang ? "border-primary text-primary" : "border-transparent text-slate-400 hover:text-slate-600"}`}
                        >
                           {lang}
                        </button>
                     ))}
                  </div>

                  <div className="space-y-6 max-w-3xl">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                          <label className="mb-1.5 block text-sm font-bold text-slate-700">Название *</label>
                          <input type="text" name={`name${activeTab === "ru" ? "Ru" : activeTab === "kk" ? "Kk" : "En"}`} 
                             value={activeTab === "ru" ? formData.nameRu : activeTab === "kk" ? formData.nameKk : formData.nameEn} 
                             onChange={handleChange} required={activeTab === "ru"}
                             className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20 font-medium" />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-sm font-bold text-slate-700">SKU (Складской артикул) *</label>
                          <input type="text" name="sku" value={formData.sku} onChange={handleChange} required className="w-full rounded-xl border border-slate-300 px-4 py-3 font-mono text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-sm font-bold text-slate-700">Slug (URL) *</label>
                          <input type="text" name="slug" value={formData.slug} onChange={handleChange} required className="w-full rounded-xl bg-slate-50 border border-slate-300 px-4 py-3 font-mono text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
                        </div>
                        <div className="md:col-span-2">
                          <label className="mb-1.5 block text-sm font-bold text-slate-700">Категория *</label>
                          <select name="categoryId" required value={formData.categoryId} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-3 font-medium focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white">
                            <option value="">Выберите категорию...</option>
                            {categories?.map(c => (
                               <React.Fragment key={c.id}>
                                  <option value={c.id} className="font-bold">{c.nameRu}</option>
                                  {c.children?.map((sub: any) => (
                                     <option key={sub.id} value={sub.id}>— {sub.nameRu}</option>
                                  ))}
                               </React.Fragment>
                            ))}
                          </select>
                        </div>
                        <div className="md:col-span-2">
                           <label className="mb-1.5 block text-sm font-bold text-slate-700">Краткое описание</label>
                           <textarea name={`shortDesc${activeTab === "ru" ? "Ru" : activeTab === "kk" ? "Kk" : "En"}`} rows={2}
                              value={activeTab === "ru" ? formData.shortDescRu : activeTab === "kk" ? formData.shortDescKk : formData.shortDescEn} 
                              onChange={handleChange}
                              className="w-full rounded-xl border border-slate-300 px-4 py-3 font-medium focus:border-primary focus:ring-2 focus:ring-primary/20" />
                        </div>
                        <div className="md:col-span-2">
                           <label className="mb-1.5 block text-sm font-bold text-slate-700">Полное описание</label>
                           <textarea name={`desc${activeTab === "ru" ? "Ru" : activeTab === "kk" ? "Kk" : "En"}`} rows={6}
                              value={activeTab === "ru" ? formData.descRu : activeTab === "kk" ? formData.descKk : formData.descEn} 
                              onChange={handleChange}
                              className="w-full rounded-xl border border-slate-300 px-4 py-3 font-medium focus:border-primary focus:ring-2 focus:ring-primary/20" />
                        </div>
                     </div>
                  </div>
               </div>
            )}

            {activeSection === "pricing" && (
               <div className="space-y-6 max-w-3xl">
                  <h2 className="text-xl font-bold text-slate-900 mb-6">Ценообразование и склад</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                       <label className="mb-1.5 block text-sm font-bold text-slate-700">Базовая цена (₸) *</label>
                       <input type="number" name="price" value={formData.price} onChange={handleChange} required min="0" className="w-full rounded-xl border border-slate-300 px-4 py-3 font-semibold focus:border-primary focus:ring-2 focus:ring-primary/20" />
                     </div>
                     <div>
                       <label className="mb-1.5 block text-sm font-bold text-slate-700">Старая цена (зачеркнутая)</label>
                       <input type="number" name="oldPrice" value={formData.oldPrice} onChange={handleChange} min="0" className="w-full rounded-xl border border-slate-300 px-4 py-3 font-semibold text-slate-500 focus:border-primary focus:ring-2 focus:ring-primary/20" />
                     </div>
                     <div>
                       <label className="mb-1.5 block text-sm font-bold text-slate-700">Закупочная цена (Себестоимость)</label>
                       <input type="number" name="costPrice" value={formData.costPrice} onChange={handleChange} min="0" className="w-full rounded-xl bg-slate-50 border border-slate-300 px-4 py-3 font-semibold text-slate-700 focus:border-primary focus:ring-2 focus:ring-primary/20" />
                     </div>
                     <div>
                       <label className="mb-1.5 block text-sm font-bold text-slate-700">Единица измерения *</label>
                       <select name="unit" value={formData.unit} onChange={handleChange} className="w-full rounded-xl border border-slate-300 px-4 py-3 font-semibold focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white">
                         <option value="шт">Штуки (шт)</option>
                         <option value="кг">Килограммы (кг)</option>
                         <option value="л">Литры (л)</option>
                         <option value="т">Тонны (т)</option>
                       </select>
                     </div>
                     <div>
                       <label className="mb-1.5 block text-sm font-bold text-slate-700">Остаток на складе *</label>
                       <input type="number" name="stock" value={formData.stock} onChange={handleChange} required min="0" className="w-full rounded-xl border border-slate-300 px-4 py-3 font-semibold focus:border-primary focus:ring-2 focus:ring-primary/20" />
                     </div>
                     <div>
                       <label className="mb-1.5 block text-sm font-bold text-slate-700">Порог уведомления об остатках</label>
                       <input type="number" name="lowStockAlert" value={formData.lowStockAlert} onChange={handleChange} min="0" className="w-full rounded-xl border border-slate-300 px-4 py-3 font-semibold text-amber-600 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" />
                     </div>
                  </div>
               </div>
            )}

            {activeSection === "images" && (
               <div className="space-y-6">
                  <div className="flex items-center justify-between mb-6">
                     <h2 className="text-xl font-bold text-slate-900">Изображения</h2>
                     <button type="button" onClick={addImageObject} className="text-sm font-semibold text-primary hover:text-primary/80 bg-primary/10 px-4 py-2 rounded-lg">
                        Добавить изображение (URL)
                     </button>
                  </div>
                  
                  {formData.images.length === 0 ? (
                     <div className="border-2 border-dashed border-slate-300 rounded-2xl p-12 flex flex-col items-center justify-center text-slate-500 bg-slate-50">
                        <ImageIcon className="h-12 w-12 text-slate-300 mb-4" />
                        <p className="font-semibold text-slate-700">Изображений пока нет</p>
                        <p className="text-sm mt-1 mb-4">Нажмите кнопку выше, чтобы добавить ссылку.</p>
                     </div>
                  ) : (
                     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {formData.images.map((img: any, i: number) => (
                           <div key={i} className="relative group rounded-2xl overflow-hidden border border-slate-200 aspect-square bg-slate-100 flex items-center justify-center">
                              <img src={img.url} alt="preview" className="object-cover w-full h-full" />
                              <div className="absolute inset-0 bg-slate-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                 <button type="button" onClick={() => removeImage(i)} className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600">
                                    <Trash2 className="h-4 w-4" />
                                 </button>
                              </div>
                           </div>
                        ))}
                     </div>
                  )}
               </div>
            )}

            {activeSection === "attributes" && (
               <div className="space-y-6">
                  <div className="flex items-center justify-between mb-6">
                     <h2 className="text-xl font-bold text-slate-900">Характеристики</h2>
                     <button type="button" onClick={addAttribute} className="text-sm font-semibold text-primary hover:text-primary/80 bg-primary/10 px-4 py-2 rounded-lg flex items-center gap-1">
                        <Plus className="h-4 w-4" /> Добавить
                     </button>
                  </div>

                  {formData.attributes.length === 0 ? (
                     <div className="border border-slate-200 rounded-2xl p-8 text-center text-slate-500 bg-slate-50">
                        Список характеристик пуст.
                     </div>
                  ) : (
                     <div className="space-y-3">
                        {formData.attributes.map((attr: any, i: number) => (
                           <div key={i} className="flex items-start gap-4 p-4 rounded-2xl border border-slate-200 bg-slate-50 group hover:border-primary/30 transition-colors">
                              <div className="mt-2 text-slate-400 cursor-grab active:cursor-grabbing">
                                 <GripVertical className="h-5 w-5" />
                              </div>
                              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                 <div>
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Название (Напр. Вес) *</label>
                                    <input type="text" value={attr.nameRu} onChange={e => updateAttribute(i, "nameRu", e.target.value)} required className="w-full rounded-lg border border-slate-300 px-3 py-2 font-medium focus:border-primary focus:ring-1 focus:ring-primary/20" />
                                 </div>
                                 <div className="flex gap-2">
                                    <div className="flex-1">
                                       <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Значение (Напр. 10 кг) *</label>
                                       <input type="text" value={attr.valueRu} onChange={e => updateAttribute(i, "valueRu", e.target.value)} required className="w-full rounded-lg border border-slate-300 px-3 py-2 font-medium focus:border-primary focus:ring-1 focus:ring-primary/20" />
                                    </div>
                                    <button type="button" onClick={() => removeAttribute(i)} className="mt-5 bg-white border border-slate-200 text-slate-400 hover:text-red-500 p-2 rounded-lg h-[42px] self-end hover:bg-red-50 transition-colors">
                                       <Trash2 className="h-4 w-4" />
                                    </button>
                                 </div>
                              </div>
                           </div>
                        ))}
                     </div>
                  )}
               </div>
            )}
         </div>
      </div>
    </form>
  );
}
