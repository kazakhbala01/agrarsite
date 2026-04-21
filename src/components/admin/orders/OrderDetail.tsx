"use client";

import { ArrowLeft, Check, ChevronDown, Package, User, Truck, CreditCard, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";

import { ORDER_STATUSES, StatusBadge } from "./StatusBadge";
import { formatPrice } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function OrderDetail({ order }: { order: any }) {
  const router = useRouter();
  const [isUpdating, setIsUpdating] = React.useState(false);
  const [newStatus, setNewStatus] = React.useState(order.status);
  const [adminNotes, setAdminNotes] = React.useState(order.adminNotes || "");

  const handleUpdate = async () => {
    setIsUpdating(true);
    try {
      const res = await fetch(`/api/admin/orders/${order.id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, adminNotes }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Ошибка при обновлении статуса");
      }
      
      router.refresh();
      alert("Статус заказа успешно обновлен!");
    } catch (error: any) {
      alert(error.message);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm sticky top-16 z-10 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/orders"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
               Заказ {order.orderNumber}
               <StatusBadge status={order.status} className="text-sm px-3 py-1" />
            </h1>
            <p className="text-sm font-medium text-slate-500 mt-1">
               Оформлен: {new Date(order.createdAt).toLocaleString("ru", {
                  day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit"
               })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:border-l border-slate-200 sm:pl-6">
           <div className="relative">
             <select 
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="appearance-none bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 pr-10 font-bold text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
             >
                {Object.entries(ORDER_STATUSES).map(([key, val]) => (
                   <option key={key} value={key}>{val.label}</option>
                ))}
             </select>
             <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
           </div>
           
           <button 
              onClick={handleUpdate}
              disabled={isUpdating || (newStatus === order.status && adminNotes === (order.adminNotes || ""))}
              className="px-5 py-2.5 bg-primary text-white font-bold text-sm rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50 shadow-sm"
           >
              Сохранить
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Main Content: Items */}
         <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
               <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-2">
                  <Package className="h-5 w-5 text-slate-400" />
                  <h2 className="font-bold text-slate-900 text-lg">Состав заказа</h2>
               </div>
               
               <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-100 text-xs font-bold uppercase text-slate-500">
                     <tr>
                        <th className="px-6 py-3 text-left">Товар</th>
                        <th className="px-6 py-3 text-center">Кол-во</th>
                        <th className="px-6 py-3 text-right">Сумма</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                     {order.items.map((item: any) => (
                        <tr key={item.id} className="hover:bg-slate-50/50">
                           <td className="px-6 py-4">
                              <Link href={`/admin/products/${item.productId}/edit`} className="font-bold text-primary hover:underline line-clamp-2">
                                 {item.nameRu}
                              </Link>
                              <div className="text-slate-500 text-xs mt-1 font-mono">{formatPrice(Number(item.price))} / {item.product?.unit || "шт"}</div>
                           </td>
                           <td className="px-6 py-4 text-center font-bold text-slate-900 bg-slate-50/50 w-24">
                              x {item.quantity}
                           </td>
                           <td className="px-6 py-4 text-right font-bold text-slate-900 w-32">
                              {formatPrice(Number(item.total))}
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>

               <div className="p-6 bg-slate-50/50 border-t border-slate-200">
                  <div className="space-y-3 font-medium text-slate-600 ml-auto max-w-sm">
                     <div className="flex justify-between items-center text-sm">
                        <span>Подытог:</span>
                        <span className="font-bold text-slate-900">{formatPrice(Number(order.subtotal))}</span>
                     </div>
                     <div className="flex justify-between items-center text-sm">
                        <span>Доставка ({order.deliveryMethod}):</span>
                        <span className="font-bold text-slate-900">{Number(order.deliveryFee) > 0 ? formatPrice(Number(order.deliveryFee)) : "Бесплатно"}</span>
                     </div>
                     <div className="border-t border-slate-200 pt-3 flex justify-between items-center mt-3">
                        <span className="text-lg font-bold text-slate-900">Итого:</span>
                        <span className="text-xl font-black text-primary">{formatPrice(Number(order.total))}</span>
                     </div>
                  </div>
               </div>
            </div>

            {/* Admin Notes */}
            <div className="bg-white rounded-3xl border border-amber-200 shadow-sm p-6 overflow-hidden relative">
               <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-400"></div>
               <h3 className="font-bold text-slate-900 mb-3 text-lg">Заметки администратора</h3>
               <textarea 
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Внутренние пометки, недоступные покупателю..."
                  className="w-full rounded-xl border border-slate-300 p-4 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-sm font-medium"
               />
               <p className="text-xs text-slate-400 mt-2">Не забудьте нажать "Сохранить" в верхнем баре после изменения заметок.</p>
            </div>
         </div>

         {/* Sidebar: Details */}
         <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
               <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-4">
                  <User className="h-5 w-5 text-slate-400" />
                  <h3 className="font-bold text-slate-900">Покупатель</h3>
               </div>
               <div className="space-y-4 text-sm">
                  <div>
                     <p className="text-slate-500 font-medium mb-0.5">Контактное лицо</p>
                     <p className="font-bold text-slate-900">{order.customerName}</p>
                  </div>
                  <div>
                     <p className="text-slate-500 font-medium mb-0.5">Телефон</p>
                     <p className="font-mono font-bold text-primary">{order.customerPhone}</p>
                     <a href={`https://wa.me/${order.customerPhone.replace(/[^0-9]/g, '')}`} target="_blank" className="text-xs text-[#25D366] font-bold mt-1 inline-block hover:underline">
                        Написать в WhatsApp
                     </a>
                  </div>
                  {order.customerEmail && (
                     <div>
                        <p className="text-slate-500 font-medium mb-0.5">Email</p>
                        <p className="font-bold text-slate-900">{order.customerEmail}</p>
                     </div>
                  )}
               </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
               <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-4">
                  <Truck className="h-5 w-5 text-slate-400" />
                  <h3 className="font-bold text-slate-900">Доставка</h3>
               </div>
               <div className="space-y-4 text-sm">
                  <div>
                     <p className="text-slate-500 font-medium mb-0.5">Метод</p>
                     <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 text-slate-700">
                        {order.deliveryMethod}
                     </span>
                  </div>
                  {order.deliveryCity && (
                     <div>
                        <p className="text-slate-500 font-medium mb-0.5">Город</p>
                        <p className="font-bold text-slate-900">{order.deliveryCity}</p>
                     </div>
                  )}
                  {order.deliveryAddress && (
                     <div>
                        <p className="text-slate-500 font-medium mb-0.5">Адрес</p>
                        <p className="font-bold text-slate-900 leading-relaxed">{order.deliveryAddress}</p>
                     </div>
                  )}
               </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
               <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-4">
                  <CreditCard className="h-5 w-5 text-slate-400" />
                  <h3 className="font-bold text-slate-900">Оплата</h3>
               </div>
               <div className="space-y-4 text-sm">
                  <div className="flex items-center justify-between">
                     <span className="text-slate-500 font-medium block">Метод оплаты</span>
                     <span className="font-bold text-slate-900">{order.paymentMethod}</span>
                  </div>
                  <div className="flex items-center justify-between">
                     <span className="text-slate-500 font-medium block">Статус</span>
                     <span className={`font-bold px-2.5 py-1 rounded-md text-xs ${order.paymentStatus === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                        {order.paymentStatus}
                     </span>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
