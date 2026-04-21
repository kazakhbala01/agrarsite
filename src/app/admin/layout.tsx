import type { Metadata } from "next";

import "../globals.css";

import { AdminShell } from "@/components/admin/layout/admin-shell";
import { auth } from "@/lib/auth";
import { fontVariables } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "AgroElite Admin",
  description: "Administrative workspace for AgroElite.",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <html lang="ru" className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full bg-slate-50 text-slate-900">
        <AdminShell session={session}>{children}</AdminShell>
      </body>
    </html>
  );
}
