"use client";
import { CATEGORIES } from "@/data/categories";
import { cn } from "@/lib/utils";
import type { CategoryId } from "@/types";

interface CategoryFilterProps {
  selected: CategoryId | "all" | "favorites" | "recent";
  onSelect: (id: CategoryId | "all" | "favorites" | "recent") => void;
  counts: Record<string, number>;
}

export function CategoryFilter({ selected, onSelect, counts }: CategoryFilterProps) {
  const all = [
    { id: "all" as const, name: "All Services", icon: "🌐", color: "text-slate-600 dark:text-slate-400", bgColor: "bg-slate-100 dark:bg-slate-800" },
    { id: "favorites" as const, name: "My Favourites", icon: "❤️", color: "text-red-600 dark:text-red-400", bgColor: "bg-red-50 dark:bg-red-950/40" },
    { id: "recent" as const, name: "Recently Visited", icon: "🕐", color: "text-purple-600 dark:text-purple-400", bgColor: "bg-purple-50 dark:bg-purple-950/40" },
    ...CATEGORIES,
  ];

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {all.map((cat) => {
        const count = counts[cat.id];
        const isSelected = selected === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id as CategoryId | "all" | "favorites" | "recent")}
            className={cn(
              "flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-all duration-200 border",
              isSelected
                ? "border-blue-500 bg-blue-600 text-white shadow-sm shadow-blue-200 dark:shadow-blue-900/30"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            )}
          >
            <span className="text-sm">{cat.icon}</span>
            <span className="whitespace-nowrap">{cat.name}</span>
            {count !== undefined && count > 0 && (
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                  isSelected ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                )}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
