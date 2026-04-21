import * as React from "react";
import { CategoryForm } from "@/components/admin/categories/CategoryForm";
import { prisma } from "@/lib/db";

export default async function NewCategoryPage() {
  const categories = await prisma.category.findMany({
    where: { parentId: null },
    orderBy: { sortOrder: "asc" }
  });

  return (
    <div className="pb-16 mt-4">
      <CategoryForm categories={categories} />
    </div>
  );
}
