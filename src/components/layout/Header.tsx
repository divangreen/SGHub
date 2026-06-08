"use client";
import { useState } from "react";
import { Moon, Sun, Sparkles, Menu, X, Heart } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

interface HeaderProps {
  onOpenAI: () => void;
  favoritesCount: number;
  onShowFavorites: () => void;
}

export function Header({ onOpenAI, favoritesCount, onShowFavorites }: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/90">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 via-white to-red-500 shadow-sm border border-red-100">
            <span className="text-sm font-black text-red-600">SG</span>
          </div>
          <div className="hidden sm:block">
            <span className="text-base font-bold text-slate-900 dark:text-slate-100">SGHub</span>
            <span className="ml-1 text-xs text-slate-400 dark:text-slate-500">· Singapore Services</span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          <span className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            100+ services
          </span>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          {/* Favourites */}
          <button
            onClick={onShowFavorites}
            className={cn(
              "relative flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-all",
              "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            )}
          >
            <Heart className="h-4 w-4" />
            <span className="hidden sm:inline">Favourites</span>
            {favoritesCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* AI Concierge */}
          <button
            onClick={onOpenAI}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-3 py-1.5 text-xs font-medium text-white hover:from-blue-700 hover:to-violet-700 shadow-sm transition-all active:scale-95"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">AI Concierge</span>
          </button>

          {/* Dark mode */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 transition-colors"
            title="Toggle dark mode"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </button>
        </div>
      </div>
    </header>
  );
}
