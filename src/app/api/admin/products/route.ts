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
    const search = searchParams.get("search") || "";
    const categoryId = searchParams.get("categoryId") || "";

    const where: any = {};
    
    if (search) {
       where.OR = [
          { nameRu: { contains: search, mode: "insensitive" } },
          { nameEn: { contains: search, mode: "insensitive" } },
          { sku: { contains: search, mode: "insensitive" } }
       ];
    }
    if (categoryId) {
       where.categoryId = categoryId;
    }

    const products = await prisma.product.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
         category: { select: { nameRu: true } },
         images: { select: { url: true }, take: 1, orderBy: { sortOrder: 'asc' } }
      }
    });

    return NextResponse.json(products);
  } catch (error: any) {
    console.error("Products fetch error:", error);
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
     
     const newProduct = await prisma.product.create({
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
           attributes: body.attributes?.length > 0 ? {
              create: body.attributes.map((attr: any) => ({
                 nameRu: attr.nameRu,
                 nameKk: attr.nameKk || "",
                 nameEn: attr.nameEn || "",
                 valueRu: attr.valueRu,
                 valueKk: attr.valueKk || "",
                 valueEn: attr.valueEn || "",
                 sortOrder: attr.sortOrder || 0
              }))
           } : undefined,
           images: body.images?.length > 0 ? {
              create: body.images.map((img: any, i: number) => ({
                 url: img.url,
                 alt: img.alt || body.nameRu,
                 sortOrder: i
              }))
           } : undefined
        }
     });
 
     return NextResponse.json(newProduct, { status: 201 });
   } catch (error: any) {
     console.error("Product creation error:", error);
     return NextResponse.json({ message: error.message || "Bad Request" }, { status: 400 });
   }
}
