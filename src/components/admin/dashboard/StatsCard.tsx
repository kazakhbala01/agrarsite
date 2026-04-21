import * as React from "react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  alert?: boolean;
}

export function StatsCard({ title, value, icon, trend, alert }: StatsCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col items-start relative overflow-hidden group">
      <div className="flex items-center justify-between w-full mb-4">
        <h3 className="text-sm font-semibold text-slate-500">{title}</h3>
        <div className={cn(
           "p-2 rounded-xl transition-colors",
           alert ? "bg-amber-100" : "bg-slate-50 group-hover:bg-slate-100"
        )}>
           {icon}
        </div>
      </div>
      
      <div className="flex items-end gap-3 px-1">
        <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{value}</span>
        {trend && (
           <span className={cn(
              "text-sm font-medium mb-1",
              trend.startsWith("+") ? "text-green-500" : "text-red-500"
           )}>
              {trend}
           </span>
        )}
      </div>

      {alert && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-500" />
      )}
    </div>
  );
}
