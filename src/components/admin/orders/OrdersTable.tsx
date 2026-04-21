"use client";

import { Eye, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { formatPrice } from "@/lib/utils";
import { StatusBadge } from "@/components/admin/orders/StatusBadge";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function OrdersTable({ orders }: { orders: any[] }) {
  const [search, setSearch] = React.useState("");

  const filteredOrders = orders.filter(
    (o) =>
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.customerPhone.includes(search)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 bg-white p-4 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex-1 flex items-center bg-slate-50 rounded-xl px-4 py-3 border border-slate-200 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
          <Search className="h-5 w-5 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Поиск по номеру заказа, клиенту или телефону..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-sm w-full ml-3 font-medium text-slate-900 placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                <th className="px-6 py-5">Номер заказа</th>
                <th className="px-6 py-5">Дата</th>
                <th className="px-6 py-5">Покупатель</th>
                <th className="px-6 py-5">Сумма</th>
                <th className="px-6 py-5">Статус</th>
                <th className="px-6 py-5 text-right">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <ShoppingBag className="h-12 w-12 text-slate-200 mb-3" />
                      <p className="text-slate-500 font-medium">Ничего не найдено по вашему запросу.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="transition-colors hover:bg-slate-50/70 group">
                    <td className="px-6 py-4">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="font-mono font-bold text-slate-900 hover:text-primary transition-colors text-[15px]"
                      >
                        {order.orderNumber}
                      </Link>
                      <div className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">
                        {order.items.length} поз.
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-medium whitespace-nowrap">
                      <div className="text-[14px]">
                        {new Date(order.createdAt).toLocaleString("ru", {
                          day: "2-digit",
                          month: "long",
                        })}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {new Date(order.createdAt).toLocaleString("ru", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{order.customerName}</div>
                      <div className="text-sm font-medium text-slate-500 mt-0.5 tracking-wide">
                        {order.customerPhone}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-slate-900 text-[15px]">
                        {formatPrice(Number(order.total))}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={order.status} className="px-3" />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors shadow-sm"
                      >
                        <Eye className="h-4 w-4 text-slate-400" /> Детали
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
