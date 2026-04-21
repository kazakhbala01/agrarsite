import * as React from "react";
import { cn } from "@/lib/utils";

export const ORDER_STATUSES = {
  new: { label: "Новый", color: "bg-amber-100 text-amber-700 border-amber-200" },
  confirmed: { label: "Подтверждён", color: "bg-blue-100 text-blue-700 border-blue-200" },
  processing: { label: "В сборке", color: "bg-purple-100 text-purple-700 border-purple-200" },
  shipped: { label: "Отправлен", color: "bg-indigo-100 text-indigo-700 border-indigo-200" },
  delivered: { label: "Доставлен", color: "bg-green-100 text-green-700 border-green-200" },
  cancelled: { label: "Отменён", color: "bg-red-100 text-red-700 border-red-200" },
} as const;

export function StatusBadge({ status, className }: { status: string, className?: string }) {
  const meta = ORDER_STATUSES[status as keyof typeof ORDER_STATUSES] || { label: status, color: "bg-slate-100 text-slate-700 border-slate-200" };
  
  return (
    <span className={cn("inline-flex items-center justify-center px-2.5 py-1 rounded-md text-xs font-bold border", meta.color, className)}>
      {meta.label}
    </span>
  );
}
