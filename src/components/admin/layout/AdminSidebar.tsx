"use client";

import { LayoutDashboard, Package, FolderTree, ShoppingBag, Settings, Tags, Image as ImageIcon, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { cn } from "@/lib/utils";

const navItems = [
  { name: "Дашборд", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Товары", href: "/admin/products", icon: Package },
  { name: "Категории", href: "/admin/categories", icon: FolderTree },
  { name: "Заказы", href: "/admin/orders", icon: ShoppingBag },
  { name: "Баннеры", href: "/admin/banners", icon: ImageIcon },
  { name: "Акции", href: "/admin/promotions", icon: Tags },
  { name: "Настройки", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const pathname = usePathname();

  return (
    <>
      <div 
         className={cn("fixed inset-0 bg-slate-900/50 z-30 md:hidden transition-opacity", isOpen ? "opacity-100" : "opacity-0 pointer-events-none")} 
         onClick={onClose} 
      />
      <aside className={cn(
         "fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-slate-300 flex-shrink-0 flex flex-col border-r border-slate-800 transition-transform md:translate-x-0 md:static",
         isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800 shrink-0">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <div className="bg-primary text-white p-1.5 rounded-lg">
               <Package className="h-5 w-5" />
            </div>
            <span className="font-bold text-lg text-white tracking-tight">AgroElite</span>
          </Link>
          <button onClick={onClose} className="md:hidden text-slate-400 hover:text-white p-1">
             <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1.5">
          <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Меню</p>
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium",
                  isActive 
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "hover:bg-slate-800 hover:text-white"
                )}
              >
                <item.icon className={cn("h-5 w-5", isActive ? "text-white" : "text-slate-400")} />
                {item.name}
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-slate-800">
           <div className="rounded-xl bg-slate-800/50 p-4 border border-slate-700">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Статус системы</h4>
              <div className="flex items-center gap-2">
                 <span className="relative flex h-2 w-2">
                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                   <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                 </span>
                 <span className="text-sm font-medium text-slate-300">API Активен</span>
              </div>
           </div>
        </div>
      </aside>
    </>
  );
}
