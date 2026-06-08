"use client";
import { CATEGORIES } from "@/data/categories";
import { cn } from "@/lib/utils";
import type { CategoryId } from "@/types";

interface SidebarProps {
  selected: CategoryId | "all" | "favorites" | "recent";
  onSelect: (id: CategoryId | "all" | "favorites" | "recent") => void;
  counts: Record<string, number>;
}

const TOP_ITEMS = [
  { id: "all" as const, name: "All Services", icon: "🌐" },
  { id: "favorites" as const, name: "My Favourites", icon: "❤️" },
  { id: "recent" as const, name: "Recently Visited", icon: "🕐" },
];

export function Sidebar({ selected, onSelect, counts }: SidebarProps) {
  return (
    <aside className="hidden lg:flex flex-col w-56 shrink-0">
      <div className="sticky top-20 space-y-1">
        <div className="mb-2 px-3">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600">
            Navigate
          </p>
        </div>
        {TOP_ITEMS.map((item) => (
          <SidebarItem
            key={item.id}
            id={item.id}
            name={item.name}
            icon={item.icon}
            selected={selected}
            onSelect={onSelect}
            count={counts[item.id]}
          />
        ))}

        <div className="my-3 px-3">
          <div className="h-px bg-slate-200 dark:bg-slate-800" />
        </div>

        <div className="mb-2 px-3">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600">
            Categories
          </p>
        </div>
        {CATEGORIES.map((cat) => (
          <SidebarItem
            key={cat.id}
            id={cat.id}
            name={cat.name}
            icon={cat.icon}
            selected={selected}
            onSelect={onSelect}
            count={counts[cat.id]}
          />
        ))}
      </div>
    </aside>
  );
}

function SidebarItem({
  id,
  name,
  icon,
  selected,
  onSelect,
  count,
}: {
  id: string;
  name: string;
  icon: string;
  selected: string;
  onSelect: (id: CategoryId | "all" | "favorites" | "recent") => void;
  count?: number;
}) {
  const isSelected = selected === id;
  return (
    <button
      onClick={() => onSelect(id as CategoryId | "all" | "favorites" | "recent")}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-all duration-150 text-left",
        isSelected
          ? "bg-blue-50 text-blue-700 font-semibold dark:bg-blue-950/40 dark:text-blue-300"
          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
      )}
    >
      <span className="text-base">{icon}</span>
      <span className="flex-1 truncate text-xs">{name}</span>
      {count !== undefined && count > 0 && (
        <span
          className={cn(
            "rounded-full px-1.5 py-0.5 text-[10px] font-medium",
            isSelected
              ? "bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400"
              : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-500"
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}
