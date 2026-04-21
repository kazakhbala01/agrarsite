"use client";

import { Bell, Menu, LogOut, Search } from "lucide-react";
import { signOut } from "next-auth/react";
import * as React from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function AdminTopbar({ session, onMenuClick }: any) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 shrink-0 z-20">
       <div className="flex items-center gap-4 w-full sm:w-auto">
          <button onClick={onMenuClick} className="md:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg">
             <Menu className="h-5 w-5" />
          </button>
          
          <div className="flex-1 sm:w-80 flex items-center bg-slate-100/80 rounded-xl px-3 py-2 focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/20 focus-within:shadow-sm border border-transparent focus-within:border-primary/30 transition-all">
             <Search className="h-4 w-4 text-slate-400 shrink-0" />
             <input 
                type="text" 
                placeholder="Поиск по системе..." 
                className="bg-transparent border-none outline-none text-sm font-medium w-full ml-2 text-slate-900 placeholder:text-slate-400"
             />
          </div>
       </div>

       <div className="flex items-center gap-4 border-l border-slate-100 pl-4 ml-4">
          <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors bg-slate-50 hover:bg-slate-100 rounded-lg">
             <Bell className="h-5 w-5" />
             <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full ring-2 ring-white"></span>
          </button>
          
          <div className="flex items-center gap-3 pl-2">
             <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900 leading-tight">{session?.user?.name || "Admin"}</p>
                <p className="text-xs font-medium text-slate-500">{session?.user?.email}</p>
             </div>
             <div className="h-10 w-10 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold shrink-0 shadow-sm">
                A
             </div>
             <button 
                onClick={() => signOut({ callbackUrl: "/admin/login" })}
                className="ml-1 text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors p-2 rounded-lg"
                title="Выйти"
             >
                <LogOut className="h-5 w-5" />
             </button>
          </div>
       </div>
    </header>
  );
}
