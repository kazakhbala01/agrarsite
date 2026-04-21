"use client";

import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from "lucide-react";
import * as React from "react";
import { useToastStore, type ToastMessage } from "@/stores/toast-store";
import { cn } from "@/lib/utils";

export function Toast({ toast }: { toast: ToastMessage }) {
  const removeToast = useToastStore((state) => state.removeToast);
  
  const [isLeaving, setIsLeaving] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLeaving(true);
    }, (toast.duration || 4000) - 300);

    return () => clearTimeout(timer);
  }, [toast.duration]);

  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-green-500" />,
    error: <AlertCircle className="h-5 w-5 text-red-500" />,
    info: <Info className="h-5 w-5 text-blue-500" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-500" />,
  };

  return (
    <div
      className={cn(
        "pointer-events-auto flex w-full max-w-sm items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-lg transition-all duration-300",
        isLeaving ? "translate-x-full opacity-0" : "translate-x-0 opacity-100 animate-in slide-in-from-right-8"
      )}
    >
      <div className="flex-shrink-0">{icons[toast.type || "info"]}</div>
      <div className="flex-1 pt-0.5">
        <p className="text-sm font-semibold text-slate-900">{toast.title}</p>
        {toast.message && <p className="mt-1 text-sm text-slate-500">{toast.message}</p>}
      </div>
      <button
        onClick={() => {
          setIsLeaving(true);
          setTimeout(() => removeToast(toast.id), 300);
        }}
        className="flex-shrink-0 text-slate-400 hover:text-slate-600 focus:outline-none"
      >
        <span className="sr-only">Close</span>
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
