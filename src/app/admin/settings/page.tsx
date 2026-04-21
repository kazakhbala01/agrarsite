import * as React from "react";
import { Save, Truck, Info, Link as LinkIcon, AlertCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Настройки
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Системные конфигурации и глобальные переменные магазина (В разработке)
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white shadow-sm transition-all hover:bg-primary/90 hover:shadow-md cursor-not-allowed opacity-50">
           <Save className="h-5 w-5" />
           Сохранить изменения
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-200 text-blue-800 rounded-2xl p-5 flex gap-3">
         <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-blue-600" />
         <p className="text-sm font-medium">Это меню в разработке (MVP). Все глобальные параметры в данный момент зашиты в переменных окружения (<code>.env</code>) и константах (<code>@/lib/constants.ts</code>). Позже они будут переведены в базу данных для живого редактирования.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 opacity-70 pointer-events-none">
         <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
               <Info className="h-5 w-5 text-slate-400" />
               <h2 className="font-bold text-lg text-slate-900">Основная информация</h2>
            </div>
            <div>
               <label className="text-sm font-bold text-slate-700 mb-1.5 block">Название сайта (RU)</label>
               <input type="text" value="AgroElite" readOnly className="w-full rounded-xl border border-slate-300 px-4 py-2 bg-slate-50" />
            </div>
            <div>
               <label className="text-sm font-bold text-slate-700 mb-1.5 block">Email поддержки</label>
               <input type="text" value="support@agroelite.kz" readOnly className="w-full rounded-xl border border-slate-300 px-4 py-2 bg-slate-50" />
            </div>
            <div>
               <label className="text-sm font-bold text-slate-700 mb-1.5 block">Служебный телефон</label>
               <input type="text" value="+7 700 000 0000" readOnly className="w-full rounded-xl border border-slate-300 px-4 py-2 bg-slate-50" />
            </div>
         </div>

         <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
               <Truck className="h-5 w-5 text-slate-400" />
               <h2 className="font-bold text-lg text-slate-900">Доставка и Оплата</h2>
            </div>
            <div>
               <label className="text-sm font-bold text-slate-700 mb-1.5 block">Базовая стоимость доставки (₸)</label>
               <input type="text" value="1500" readOnly className="w-full rounded-xl border border-slate-300 px-4 py-2 bg-slate-50" />
            </div>
            <div>
               <label className="text-sm font-bold text-slate-700 mb-1.5 block">Порог бесплатной доставки (₸)</label>
               <input type="text" value="20000" readOnly className="w-full rounded-xl border border-slate-300 px-4 py-2 bg-slate-50" />
            </div>
         </div>
      </div>
    </div>
  );
}
