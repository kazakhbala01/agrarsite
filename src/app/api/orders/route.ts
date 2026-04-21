import { NextResponse } from "next/server";
import { z } from "zod";

import { prisma } from "@/lib/db";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Введите корректное имя"),
  customerPhone: z.string(),
  customerEmail: z.string().optional().nullable(),
  deliveryMethod: z.enum(["pickup", "courier", "post"]),
  deliveryAddress: z.string().optional(),
  deliveryCity: z.string().optional(),
  deliveryNote: z.string().optional(),
  paymentMethod: z.enum(["cash", "transfer", "on_delivery"]),
  items: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        price: z.number(),
        quantity: z.number().min(1),
      })
    )
    .min(1),
});

function generateOrderNumber(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0");
  return `AG-${date}-${random}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validated = checkoutSchema.parse(body);

    const subtotal = validated.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const hasFreeShipping = subtotal >= 50000;

    const baseDeliveryFee =
      validated.deliveryMethod === "post"
        ? 3000
        : validated.deliveryMethod === "courier"
        ? 2000
        : 0;
    const deliveryFee = hasFreeShipping ? 0 : baseDeliveryFee;
    const total = subtotal + deliveryFee;

    const orderNumber = generateOrderNumber();

    // Prisma Transaction ensures all database changes are committed atomically.
    const orderResult = await prisma.$transaction(async (tx) => {
      // 1. Verify existence and stock bounds
      for (const item of validated.items) {
        const product = await tx.product.findUnique({
          where: { id: item.id },
        });

        if (!product) {
          throw new Error(`Продукт ${item.name} не найден.`);
        }

        if (product.stock < item.quantity) {
          throw new Error(
            `Недостаточно товара "${item.name}" в наличии. Доступно: ${product.stock}`
          );
        }
      }

      // 2. Establish foundational Order record mapped with OrderItems natively
      const newOrder = await tx.order.create({
        data: {
          orderNumber,
          customerName: validated.customerName,
          customerPhone: validated.customerPhone,
          customerEmail: validated.customerEmail || null,
          deliveryMethod: validated.deliveryMethod,
          deliveryAddress: validated.deliveryAddress || null,
          deliveryCity: validated.deliveryCity || null,
          deliveryNote: validated.deliveryNote || null,
          paymentMethod: validated.paymentMethod,
          subtotal,
          deliveryFee,
          total,
          items: {
            create: validated.items.map((item) => ({
              productId: item.id,
              nameRu: item.name,
              quantity: item.quantity,
              price: item.price,
              total: item.price * item.quantity,
            })),
          },
        },
      });

      // 3. Decrement Product Stock levels reflecting immediate reserve logic mapping
      for (const item of validated.items) {
        await tx.product.update({
          where: { id: item.id },
          data: { stock: { decrement: item.quantity } },
        });
      }

      return newOrder;
    });

    return NextResponse.json(
      { orderNumber: orderResult.orderNumber, id: orderResult.id },
      { status: 201 }
    );
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("Order creation transaction rejected:", error);
    return NextResponse.json(
      { message: error.message || "Произошла ошибка при создании заказа." },
      { status: 400 }
    );
  }
}
