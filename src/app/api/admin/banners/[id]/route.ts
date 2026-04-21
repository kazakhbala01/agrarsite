import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const body = await req.json();

    const updated = await prisma.banner.update({
      where: { id },
      data: {
            titleRu: body.titleRu || null,
            titleKk: body.titleKk || null,
            titleEn: body.titleEn || null,
            subtitleRu: body.subtitleRu || null,
            subtitleKk: body.subtitleKk || null,
            subtitleEn: body.subtitleEn || null,
            imageDesktop: body.imageDesktop,
            imageMobile: body.imageMobile || null,
            link: body.link || null,
            buttonTextRu: body.buttonTextRu || null,
            buttonTextKk: body.buttonTextKk || null,
            buttonTextEn: body.buttonTextEn || null,
            position: body.position || "hero",
            sortOrder: Number(body.sortOrder) || 0,
            isActive: body.isActive ?? true,
      }
    });

    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}

export async function DELETE(
   req: Request,
   { params }: { params: Promise<{ id: string }> }
 ) {
   try {
     const session = await auth();
     if (!session?.user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
 
     const { id } = await params;
     await prisma.banner.delete({ where: { id } });
 
     return NextResponse.json({ success: true });
   } catch (error: any) {
     return NextResponse.json({ message: error.message }, { status: 400 });
   }
 }
