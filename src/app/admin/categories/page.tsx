import { Plus } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { CategoriesTable } from "@/components/admin/categories/CategoriesTable";
import { prisma } from "@/lib/db";

// Remove Next.js Edge conflicting dynamic route segment config
export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      _count: {
        select: { products: true }
      }
    }
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Категории
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Управление структурой каталога. Количество: {categories.length}
          </p>
        </div>
        <Link
          href="/admin/categories/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
        >
          <Plus className="h-5 w-5" />
          Добавить
        </Link>
      </div>

      <CategoriesTable categories={categories} />
    </div>
  );
}
