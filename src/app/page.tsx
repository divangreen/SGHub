"use client";
import { useState, useMemo, useCallback } from "react";
import { Sparkles, TrendingUp, AlertCircle, ChevronRight, X } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { SearchBar } from "@/components/features/SearchBar";
import { CategoryFilter } from "@/components/features/CategoryFilter";
import { ServiceCard } from "@/components/features/ServiceCard";
import { LifeEventFilter } from "@/components/features/LifeEventFilter";
import { EmergencyBanner } from "@/components/features/EmergencyBanner";
import { AIConcierge } from "@/components/features/AIConcierge";
import { useFavorites, useRecentlyVisited } from "@/hooks/useStore";
import { SERVICES, POPULAR_SERVICES } from "@/data/services";
import { CATEGORIES } from "@/data/categories";
import type { CategoryId, LifeEventId } from "@/types";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all" | "favorites" | "recent">("all");
  const [selectedLifeEvent, setSelectedLifeEvent] = useState<LifeEventId | null>(null);
  const [showAI, setShowAI] = useState(false);
  const [aiInitialQuery, setAiInitialQuery] = useState("");
  const [showEmergency, setShowEmergency] = useState(false);

  const { favorites, toggle: toggleFavorite, isFavorite } = useFavorites();
  const { recent, add: addRecent } = useRecentlyVisited();

  const handleAISearch = useCallback((q: string) => {
    setAiInitialQuery(q);
    setShowAI(true);
  }, []);

  const handleVisit = useCallback(
    (id: string) => {
      addRecent(id);
    },
    [addRecent]
  );

  const filteredServices = useMemo(() => {
    let list = SERVICES;

    if (selectedCategory === "favorites") {
      list = list.filter((s) => favorites.includes(s.id));
    } else if (selectedCategory === "recent") {
      const recentSet = new Set(recent);
      list = list.filter((s) => recentSet.has(s.id));
      list = [...list].sort((a, b) => recent.indexOf(a.id) - recent.indexOf(b.id));
    } else if (selectedCategory !== "all") {
      list = list.filter((s) => s.category === selectedCategory);
    }

    if (selectedLifeEvent) {
      list = list.filter((s) => s.lifeEvents?.includes(selectedLifeEvent));
    }

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    return list;
  }, [search, selectedCategory, selectedLifeEvent, favorites, recent]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: SERVICES.length,
      favorites: favorites.length,
      recent: recent.length,
    };
    for (const cat of CATEGORIES) {
      counts[cat.id] = SERVICES.filter((s) => s.category === cat.id).length;
    }
    return counts;
  }, [favorites.length, recent.length]);

  const categoryTitle = useMemo(() => {
    if (selectedCategory === "all") return "All Services";
    if (selectedCategory === "favorites") return "My Favourites";
    if (selectedCategory === "recent") return "Recently Visited";
    return CATEGORIES.find((c) => c.id === selectedCategory)?.name ?? "Services";
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header
        onOpenAI={() => {
          setAiInitialQuery("");
          setShowAI(true);
        }}
        favoritesCount={favorites.length}
        onShowFavorites={() => setSelectedCategory("favorites")}
      />

      {/* AI Concierge Panel */}
      {showAI && (
        <div className="fixed inset-0 z-50 flex items-end justify-end p-4 sm:items-start sm:pt-16">
          <div
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={() => setShowAI(false)}
          />
          <div className="relative flex h-[600px] w-full max-w-md flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950 overflow-hidden">
            <AIConcierge
              initialQuery={aiInitialQuery}
              onClose={() => setShowAI(false)}
            />
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-6">
        {/* Hero */}
        <div className="mb-6 text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:border-blue-900/40 dark:bg-blue-950/40 dark:text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
            Singapore&apos;s #1 Government Services Hub
          </div>
          <h1 className="mb-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Find any Singapore service,{" "}
            <span className="text-blue-600">instantly</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            100+ government portals, healthcare, housing, CPF, grants &amp; more — all in one place
          </p>
        </div>

        {/* Search */}
        <SearchBar
          value={search}
          onChange={setSearch}
          onAISearch={handleAISearch}
          className="mb-4 max-w-2xl mx-auto"
        />

        {/* Life Events */}
        <div className="mb-4">
          <LifeEventFilter selected={selectedLifeEvent} onSelect={setSelectedLifeEvent} />
        </div>

        {/* Main layout */}
        <div className="flex gap-6">
          <Sidebar
            selected={selectedCategory}
            onSelect={setSelectedCategory}
            counts={categoryCounts}
          />

          <main className="flex-1 min-w-0 space-y-6">
            {/* Mobile category filter */}
            <div className="lg:hidden">
              <CategoryFilter
                selected={selectedCategory}
                onSelect={setSelectedCategory}
                counts={categoryCounts}
              />
            </div>

            {/* Emergency toggle */}
            {!showEmergency && selectedCategory === "all" && !search && !selectedLifeEvent && (
              <button
                onClick={() => setShowEmergency(true)}
                className="flex w-full items-center justify-between rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 hover:bg-red-100 dark:border-red-900/40 dark:bg-red-950/20 dark:text-red-300 dark:hover:bg-red-950/40 transition-all"
              >
                <span className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  Emergency Hotlines (999 / 995 / SOS)
                </span>
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
            {showEmergency && (
              <div className="relative">
                <EmergencyBanner />
                <button
                  onClick={() => setShowEmergency(false)}
                  className="absolute right-3 top-3 rounded-lg p-1 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Popular Services */}
            {selectedCategory === "all" && !search && !selectedLifeEvent && (
              <section>
                <div className="mb-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Popular Services
                  </h2>
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                    Most Visited
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {POPULAR_SERVICES.map((svc) => (
                    <ServiceCard
                      key={svc.id}
                      service={svc}
                      isFavorite={isFavorite(svc.id)}
                      onToggleFavorite={toggleFavorite}
                      onVisit={handleVisit}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Filtered results */}
            <section>
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {search ? `Results for "${search}"` : categoryTitle}
                  </h2>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                    {filteredServices.length}
                  </span>
                </div>
                {(search || selectedLifeEvent) && (
                  <button
                    onClick={() => {
                      setSearch("");
                      setSelectedLifeEvent(null);
                    }}
                    className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
                  >
                    <X className="h-3.5 w-3.5" />
                    Clear filters
                  </button>
                )}
              </div>

              {filteredServices.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-16 dark:border-slate-700 dark:bg-slate-900">
                  <span className="mb-3 text-4xl">🔍</span>
                  <p className="mb-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    No services found
                  </p>
                  <p className="text-xs text-slate-500">
                    Try a different search term or{" "}
                    <button
                      onClick={() => handleAISearch(search)}
                      className="text-blue-600 hover:underline dark:text-blue-400"
                    >
                      ask the AI Concierge
                    </button>
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredServices.map((svc) => (
                    <ServiceCard
                      key={svc.id}
                      service={svc}
                      isFavorite={isFavorite(svc.id)}
                      onToggleFavorite={toggleFavorite}
                      onVisit={handleVisit}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* AI CTA */}
            {!showAI && (
              <div className="rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-violet-50 p-5 dark:border-blue-900/40 dark:from-blue-950/20 dark:to-violet-950/20">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 shadow-sm">
                      <Sparkles className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        Not sure where to go?
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Ask the AI Concierge — tell it your situation and it will direct you
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowAI(true)}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-sm font-medium text-white hover:from-blue-700 hover:to-violet-700 shadow-sm transition-all active:scale-95 whitespace-nowrap"
                  >
                    <Sparkles className="h-4 w-4" />
                    Ask AI Concierge
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-red-600">
                <span className="text-[10px] font-black text-white">SG</span>
              </div>
              <span className="text-sm font-bold text-slate-900 dark:text-slate-100">SGHub</span>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-600 max-w-md">
              SGHub is an independent directory. All links point to official Singapore government and
              authorised service portals. Not affiliated with the Singapore Government.
            </p>
            <p className="text-xs text-slate-300 dark:text-slate-700">
              © 2025 SGHub · Built for Singapore residents
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
