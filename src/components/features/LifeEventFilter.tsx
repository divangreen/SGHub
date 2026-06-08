"use client";
import { LIFE_EVENTS } from "@/data/categories";
import { cn } from "@/lib/utils";
import type { LifeEventId } from "@/types";

interface LifeEventFilterProps {
  selected: LifeEventId | null;
  onSelect: (id: LifeEventId | null) => void;
}

export function LifeEventFilter({ selected, onSelect }: LifeEventFilterProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 p-4">
      <h2 className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
        🔍 Search by Life Event
      </h2>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-7">
        {LIFE_EVENTS.map((ev) => (
          <button
            key={ev.id}
            onClick={() => onSelect(selected === ev.id ? null : ev.id)}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center transition-all duration-200",
              selected === ev.id
                ? "border-blue-500 bg-blue-50 dark:bg-blue-950/40"
                : "border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            )}
          >
            <span className="text-2xl">{ev.icon}</span>
            <span
              className={cn(
                "text-xs font-medium leading-tight",
                selected === ev.id
                  ? "text-blue-700 dark:text-blue-300"
                  : "text-slate-700 dark:text-slate-300"
              )}
            >
              {ev.name}
            </span>
          </button>
        ))}
      </div>
      {selected && (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Showing services for: <strong>{LIFE_EVENTS.find((e) => e.id === selected)?.description}</strong>
          {" "}
          <button onClick={() => onSelect(null)} className="text-blue-600 hover:underline dark:text-blue-400">
            Clear
          </button>
        </p>
      )}
    </div>
  );
}
