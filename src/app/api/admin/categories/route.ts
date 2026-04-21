import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");

    const categories = await prisma.category.findMany({
      where: search ? {
         OR: [
            { nameRu: { contains: search, mode: 'insensitive' } },
            { nameEn: { contains: search, mode: 'insensitive' } }
         ]
      } : undefined,
      orderBy: { sortOrder: 'asc' },
      include: {
         _count: {
            select: { products: true }
         }
      }
    });

    return NextResponse.json(categories);
  } catch (error: any) {
    console.error("Categories fetch error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
   try {
     const session = await auth();
     if (!session?.user) {
       return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
     }
 
     const body = await req.json();
     
     const newCategory = await prisma.category.create({
        data: {
           nameRu: body.nameRu,
           nameKk: body.nameKk || "",
           nameEn: body.nameEn || "",
           slug: body.slug,
           descRu: body.descRu || undefined,
           descKk: body.descKk || undefined,
           descEn: body.descEn || undefined,
           icon: body.icon || undefined,
           image: body.image || undefined,
           parentId: body.parentId || undefined,
           sortOrder: Number(body.sortOrder) || 0,
           isActive: body.isActive ?? true,
        }
     });
 
     return NextResponse.json(newCategory, { status: 201 });
   } catch (error: any) {
     console.error("Category creation error:", error);
     return NextResponse.json({ message: error.message || "Bad Request" }, { status: 400 });
   }
}
