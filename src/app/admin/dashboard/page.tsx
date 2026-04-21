import { AlertTriangle, DollarSign, PackageOpen, ShoppingCart } from "lucide-react";
import * as React from "react";

import { RecentOrders } from "@/components/admin/dashboard/RecentOrders";
import { StatsCard } from "@/components/admin/dashboard/StatsCard";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await auth();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [
    ordersToday,
    revenueResult,
    totalProducts,
    lowStockProducts,
    recentOrders,
  ] = await Promise.all([
    prisma.order.count({ where: { createdAt: { gte: today } } }),
    prisma.order.aggregate({
      where: { createdAt: { gte: today } },
      _sum: { total: true },
    }),
    prisma.product.count({ where: { isActive: true } }),
    prisma.product.count({ where: { stock: { lte: 5 }, isActive: true } }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
  ]);

  const revenueToday = Number(revenueResult._sum.total || 0);

  return (
    <div className="space-y-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Дашборд
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Добро пожаловать обратно, {session?.user?.name}!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Заказы сегодня"
          value={ordersToday.toString()}
          icon={<ShoppingCart className="h-6 w-6 text-blue-500" />}
          trend="+12%"
        />
        <StatsCard
          title="Выручка сегодня"
          value={formatPrice(revenueToday)}
          icon={<DollarSign className="h-6 w-6 text-green-500" />}
          trend="+8%"
        />
        <StatsCard
          title="Активные товары"
          value={totalProducts.toString()}
          icon={<PackageOpen className="h-6 w-6 text-purple-500" />}
        />
        <StatsCard
          title="Низкий остаток"
          value={lowStockProducts.toString()}
          icon={<AlertTriangle className="h-6 w-6 text-amber-500" />}
          alert={lowStockProducts > 0}
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-6">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Последние заказы</h2>
            <a
              href="/admin/orders"
              className="text-sm font-medium text-primary hover:underline hover:text-primary/80 transition-colors"
            >
              Смотреть все
            </a>
          </div>
          <RecentOrders orders={recentOrders} />
        </div>

        <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <PackageOpen className="mb-6 h-16 w-16 text-slate-200 drop-shadow-sm" />
          <h3 className="mb-2 font-bold text-slate-900 tracking-tight text-lg">
            Популярные товары
          </h3>
          <p className="max-w-[240px] text-sm text-slate-500 leading-relaxed text-balance">
            Отчет по самым продаваемым позициям будет доступен после накопления
            достаточной статистики.
          </p>
        </div>
      </div>
    </div>
  );
}
