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
    const category = await prisma.category.findUnique({
      where: { id },
    });

    if (!category) {
      return NextResponse.json({ message: "Category not found" }, { status: 404 });
    }

    return NextResponse.json(category);
  } catch (error: any) {
    console.error("Category fetch error:", error);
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

    const updated = await prisma.category.update({
      where: { id },
      data: {
        nameRu: body.nameRu,
        nameKk: body.nameKk,
        nameEn: body.nameEn,
        slug: body.slug,
        descRu: body.descRu,
        descKk: body.descKk,
        descEn: body.descEn,
        icon: body.icon,
        image: body.image,
        parentId: body.parentId,
        sortOrder: Number(body.sortOrder) || 0,
        isActive: body.isActive ?? true,
      },
    });

    return NextResponse.json(updated);
  } catch (error: any) {
    console.error("Category update error:", error);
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

    // Optional: add a check if it has children or products before deleting
    const productCount = await prisma.product.count({ where: { categoryId: id } });
    if (productCount > 0) {
      return NextResponse.json(
        { message: "Cannot delete category with associated products" },
        { status: 400 }
      );
    }

    await prisma.category.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Category delete error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
