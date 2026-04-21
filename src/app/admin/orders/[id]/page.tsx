import { notFound } from "next/navigation";
import * as React from "react";
import { OrderDetail } from "@/components/admin/orders/OrderDetail";
import { prisma } from "@/lib/db";

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: {
         include: { product: { select: { images: { take: 1 }, unit: true } } }
      }
    }
  });

  if (!order) notFound();

  return (
    <div className="pb-16 mt-4">
       <OrderDetail order={order} />
    </div>
  );
}
