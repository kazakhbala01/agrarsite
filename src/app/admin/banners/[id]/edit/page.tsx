import { notFound } from "next/navigation";
import * as React from "react";
import { BannerForm } from "@/components/admin/banners/BannerForm";
import { prisma } from "@/lib/db";

export default async function EditBannerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const banner = await prisma.banner.findUnique({ where: { id } });

  if (!banner) {
    notFound();
  }

  return (
    <div className="pb-16 mt-4">
      <BannerForm initialData={banner} />
    </div>
  );
}
