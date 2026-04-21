import * as React from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

export function RecentOrders({ orders }: { orders: any[] }) {
  if (orders.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500 text-sm">
        Нет новых заказов для отображения.
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-50 text-blue-600 border-blue-200";
      case "processing":
        return "bg-amber-50 text-amber-600 border-amber-200";
      case "completed":
        return "bg-green-50 text-green-600 border-green-200";
      case "cancelled":
        return "bg-slate-50 text-slate-600 border-slate-200";
      default:
        return "bg-slate-50 text-slate-600 border-slate-200";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "new":
        return "Новый";
      case "processing":
        return "В обработке";
      case "completed":
        return "Выполнен";
      case "cancelled":
        return "Отменён";
      default:
        return status;
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
            <th className="px-6 py-4 font-semibold">Заказ</th>
            <th className="px-6 py-4 font-semibold">Дата</th>
            <th className="px-6 py-4 font-semibold">Покупатель</th>
            <th className="px-6 py-4 font-semibold">Сумма</th>
            <th className="px-6 py-4 font-semibold">Статус</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-slate-50/70 transition-colors">
              <td className="px-6 py-4 font-mono text-slate-900 font-semibold cursor-pointer">
                 <Link href={`/admin/orders/${order.id}`} className="hover:text-primary">
                    {order.orderNumber}
                 </Link>
              </td>
              <td className="px-6 py-4 text-slate-500">
                 {new Date(order.createdAt).toLocaleDateString("ru-RU", {
                    day: "numeric",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                 })}
              </td>
              <td className="px-6 py-4 text-slate-700 font-medium">
                 {order.customerName}
              </td>
              <td className="px-6 py-4 font-bold text-slate-900">
                 {formatPrice(Number(order.total))}
              </td>
              <td className="px-6 py-4">
                 <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold border ${getStatusColor(order.status)}`}>
                    {getStatusLabel(order.status)}
                 </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
