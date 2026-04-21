import * as React from "react";
import { prisma } from "@/lib/db";
import { OrdersTable } from "@/components/admin/orders/OrdersTable";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      items: { select: { id: true } }
    }
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Заказы
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Журнал заказов магазина. Всего записей: {orders.length}
          </p>
        </div>
      </div>
      <OrdersTable orders={orders} />
    </div>
  );
}
