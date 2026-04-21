import { notFound } from "next/navigation";
import * as React from "react";
import { ProductForm } from "@/components/admin/products/ProductForm";
import { prisma } from "@/lib/db";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const [product, categories] = await Promise.all([
     prisma.product.findUnique({ 
        where: { id },
        include: {
           images: { orderBy: { sortOrder: 'asc' } },
           attributes: { orderBy: { sortOrder: 'asc' } }
        }
     }),
     prisma.category.findMany({
       where: { parentId: null },
       orderBy: { sortOrder: "asc" },
       include: {
          children: { orderBy: { sortOrder: "asc" } }
       }
     })
  ]);

  if (!product) {
    notFound();
  }

  return (
    <div className="pb-16 mt-4">
      <ProductForm initialData={product} categories={categories} />
    </div>
  );
}
