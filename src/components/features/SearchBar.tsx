"use client";
import { useRef, useEffect } from "react";
import { Search, X, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  onAISearch?: (q: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({ value, onChange, onAISearch, placeholder, className }: SearchBarProps) {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        ref.current?.focus();
      }
      if (e.key === "Escape") ref.current?.blur();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div className={cn("relative group", className)}>
      <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />

      <input
        ref={ref}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? "Search 100+ Singapore services… (⌘K)"}
        className={cn(
          "w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-11 pr-20 text-sm text-slate-900 shadow-sm",
          "placeholder:text-slate-400",
          "focus:border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-100",
          "dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500",
          "dark:focus:border-blue-500 dark:focus:ring-blue-950/50",
          "transition-all duration-200"
        )}
      />

      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
        {value && (
          <button
            onClick={() => onChange("")}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        {onAISearch && value.length > 2 && (
          <button
            onClick={() => onAISearch(value)}
            className="flex items-center gap-1 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-2.5 py-1 text-xs font-medium text-white hover:from-blue-700 hover:to-violet-700 transition-all active:scale-95"
            title="Ask AI Concierge"
          >
            <Sparkles className="h-3 w-3" />
            Ask AI
          </button>
        )}
      </div>
    </div>
  );
}
