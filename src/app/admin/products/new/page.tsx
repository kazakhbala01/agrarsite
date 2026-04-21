import * as React from "react";
import { ProductForm } from "@/components/admin/products/ProductForm";
import { prisma } from "@/lib/db";

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({
    where: { parentId: null },
    orderBy: { sortOrder: "asc" },
    include: {
       children: { orderBy: { sortOrder: "asc" } }
    }
  });

  return (
    <div className="pb-16 mt-4">
      <ProductForm categories={categories} />
    </div>
  );
}
