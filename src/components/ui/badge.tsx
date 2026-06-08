import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "secondary" | "outline" | "destructive" | "success";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        {
          "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300": variant === "default",
          "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300": variant === "secondary",
          "border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300": variant === "outline",
          "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300": variant === "destructive",
          "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300": variant === "success",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
