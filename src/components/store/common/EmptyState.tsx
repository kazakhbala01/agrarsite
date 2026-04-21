import { PackageX, SearchX } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: "package" | "search";
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon = "package",
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-8 md:p-12 text-center min-h-[300px] md:min-h-[400px] border border-dashed rounded-2xl bg-white",
        className
      )}
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-50 mb-6 drop-shadow-sm border">
        {icon === "package" ? (
          <PackageX className="h-10 w-10 text-slate-400" />
        ) : (
          <SearchX className="h-10 w-10 text-slate-400" />
        )}
      </div>
      <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-2">
        {title}
      </h3>
      {description && (
        <p className="text-base text-slate-500 max-w-md mb-6">{description}</p>
      )}
      {action && <div>{action}</div>}
    </div>
  );
}
