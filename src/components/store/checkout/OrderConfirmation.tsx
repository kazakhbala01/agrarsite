"use client";

import { CheckCircle2, ChevronRight } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { formatPrice } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function OrderConfirmation({ order, lang, dictionary }: any) {
  return (
    <div className="flex flex-col items-center justify-center max-w-3xl mx-auto py-12 md:py-20 text-center px-4">
      <div className="rounded-full bg-green-50 p-6 mb-8 ring-8 ring-green-50/50 shadow-inner">
        <CheckCircle2 className="h-20 w-20 text-green-500 flex-shrink-0 animate-in zoom-in duration-500" />
      </div>
      
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
        Заказ принят!
      </h1>
      <p className="text-lg text-slate-600 mb-10 max-w-md">
        Ожидайте звонка менеджера для подтверждения. Номер вашего заказа:{" "}
        <span className="font-bold text-slate-900 bg-slate-100 px-2 py-1 rounded-md">{order.orderNumber}</span>
      </p>

      <div className="w-full rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 text-left mb-10 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center justify-between">
          <span>Детали заказа</span>
          <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            {order.items.length} поз.
          </span>
        </h2>
        
        <div className="space-y-5 divide-y divide-slate-100">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {order.items.map((item: any) => (
            <div key={item.id} className="pt-5 first:pt-0 flex justify-between gap-4">
              <div className="pr-4">
                <p className="font-medium text-slate-900 line-clamp-2">{item.nameRu}</p>
                <p className="text-sm text-slate-500 mt-1">
                  {item.quantity} шт <span className="mx-1 text-slate-300">×</span> {formatPrice(item.price)}
                </p>
              </div>
              <div className="font-bold text-slate-900 whitespace-nowrap mt-0.5">
                {formatPrice(item.total)}
              </div>
            </div>
          ))}
        </div>
        
        <div className="border-t border-slate-200 pt-6 mt-8 space-y-3">
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500">Подытог</span>
            <span className="font-medium text-slate-900">{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500">Доставка</span>
            <span className="font-medium text-slate-900">
              {Number(order.deliveryFee) > 0 ? formatPrice(order.deliveryFee) : "Бесплатно"}
            </span>
          </div>
          <div className="flex justify-between items-center text-xl font-bold pt-4 mt-2 border-t border-slate-100">
            <span className="text-slate-900">Итого</span>
            <span className="text-primary">{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
        <Link
          href={`/${lang}/catalog`}
          className="flex-1 sm:flex-none justify-center inline-flex items-center gap-2 rounded-xl bg-slate-100 px-8 py-4 text-base font-semibold text-slate-900 hover:bg-slate-200 transition-colors"
        >
          В каталог <ChevronRight className="w-4 h-4 text-slate-400" />
        </Link>
        <a
          href="https://wa.me/77770000000"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 sm:flex-none justify-center inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-8 py-4 text-base font-bold text-white hover:bg-[#20bd5a] transition-colors shadow-md shadow-[#25D366]/20"
        >
          Связаться в WhatsApp
        </a>
      </div>
    </div>
  );
}
