import { notFound } from "next/navigation";
import * as React from "react";
import { CategoryForm } from "@/components/admin/categories/CategoryForm";
import { prisma } from "@/lib/db";

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const [category, categories] = await Promise.all([
     prisma.category.findUnique({ where: { id } }),
     prisma.category.findMany({
       where: { parentId: null, id: { not: id } },
       orderBy: { sortOrder: "asc" }
     })
  ]);

  if (!category) {
    notFound();
  }

  return (
    <div className="pb-16 mt-4">
      <CategoryForm initialData={category} categories={categories} />
    </div>
  );
}
