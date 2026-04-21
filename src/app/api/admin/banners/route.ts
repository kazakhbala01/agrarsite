import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function GET() {
  const banners = await prisma.banner.findMany({ orderBy: { sortOrder: 'asc' } });
  return NextResponse.json(banners);
}

export async function POST(req: Request) {
   try {
      const session = await auth();
      if (!session?.user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
      
      const body = await req.json();
      const newBanner = await prisma.banner.create({ 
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
      return NextResponse.json(newBanner);
   } catch (error: any) {
      return NextResponse.json({ message: error.message }, { status: 400 });
   }
}
