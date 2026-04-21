import { Loader2 } from "lucide-react";
import * as React from "react";

export default function CatalogLoading() {
  return (
    <div className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-4">
      <Loader2 className="h-10 w-10 animate-spin text-primary" />
      <p className="text-sm font-medium text-slate-500">Загрузка...</p>
    </div>
  );
}
