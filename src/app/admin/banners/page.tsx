import { Plus } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { BannersGrid } from "@/components/admin/banners/BannersGrid";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function BannersPage() {
  const banners = await prisma.banner.findMany({
    orderBy: { sortOrder: "asc" }
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Баннеры
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Управление промо-слайдерами на сайте.
          </p>
        </div>
        <Link
          href="/admin/banners/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
        >
          <Plus className="h-5 w-5" />
          Добавить баннер
        </Link>
      </div>

      <BannersGrid banners={banners} />
    </div>
  );
}
