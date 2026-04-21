import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        sortOrder: "asc",
      },
      include: {
        children: {
          orderBy: { sortOrder: "asc" },
        },
      },
    });

    // Return root categories with their nested children mapped by Prisma
    const rootCategories = categories.filter((c) => !c.parentId);

    return NextResponse.json(rootCategories);
  } catch (error) {
    console.error("[CATEGORIES_GET]", error);
    return new NextResponse("Internal error", { status: 500 });
  }
}
