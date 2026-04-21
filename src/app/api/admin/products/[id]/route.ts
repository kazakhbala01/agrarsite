import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
         images: { orderBy: { sortOrder: 'asc' } },
         attributes: { orderBy: { sortOrder: 'asc' } }
      }
    });

    if (!product) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error: any) {
    console.error("Product fetch error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();

    const updated = await prisma.product.update({
      where: { id },
      data: {
        nameRu: body.nameRu,
        nameKk: body.nameKk || "",
        nameEn: body.nameEn || "",
        slug: body.slug,
        sku: body.sku,
        descRu: body.descRu || undefined,
        descKk: body.descKk || undefined,
        descEn: body.descEn || undefined,
        shortDescRu: body.shortDescRu || undefined,
        shortDescKk: body.shortDescKk || undefined,
        shortDescEn: body.shortDescEn || undefined,
        price: Number(body.price),
        oldPrice: body.oldPrice ? Number(body.oldPrice) : undefined,
        costPrice: body.costPrice ? Number(body.costPrice) : undefined,
        stock: Number(body.stock) || 0,
        lowStockAlert: Number(body.lowStockAlert) || 5,
        unit: body.unit || "шт",
        categoryId: body.categoryId,
        brand: body.brand || undefined,
        isActive: body.isActive ?? true,
        isFeatured: body.isFeatured ?? false,
        badges: body.badges || [],
        attributes: {
           deleteMany: {},
           ...(body.attributes?.length > 0 && {
              create: body.attributes.map((attr: any) => ({
                 nameRu: attr.nameRu,
                 nameKk: attr.nameKk || "",
                 nameEn: attr.nameEn || "",
                 valueRu: attr.valueRu,
                 valueKk: attr.valueKk || "",
                 valueEn: attr.valueEn || "",
                 sortOrder: attr.sortOrder || 0
              }))
           })
        },
        images: {
           deleteMany: {},
           ...(body.images?.length > 0 && {
              create: body.images.map((img: any, i: number) => ({
                 url: img.url,
                 alt: img.alt || body.nameRu,
                 sortOrder: i
              }))
           })
        }
      },
    });

    return NextResponse.json(updated);
  } catch (error: any) {
    console.error("Product update error:", error);
    return NextResponse.json({ message: error.message || "Bad Request" }, { status: 400 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    // Soft check if there are order items referencing this
    const orderItemsCount = await prisma.orderItem.count({ where: { productId: id } });
    if (orderItemsCount > 0) {
      return NextResponse.json(
        { message: "Cannot delete product that is part of existing orders. Try setting it to inactive instead." },
        { status: 400 }
      );
    }

    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Product delete error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
