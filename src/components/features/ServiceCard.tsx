"use client";
import { useState } from "react";
import type { Service } from "@/types";
import { CATEGORIES } from "@/data/categories";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Heart,
  ExternalLink,
  Copy,
  Check,
  AlertCircle,
} from "lucide-react";

interface ServiceCardProps {
  service: Service;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onVisit: (id: string) => void;
}

export function ServiceCard({
  service,
  isFavorite,
  onToggleFavorite,
  onVisit,
}: ServiceCardProps) {
  const [copied, setCopied] = useState(false);
  const category = CATEGORIES.find((c) => c.id === service.category);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await navigator.clipboard.writeText(service.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite(service.id);
  };

  return (
    <a
      href={service.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onVisit(service.id)}
      className={cn(
        "group relative flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-200",
        "hover:shadow-md hover:border-slate-300 hover:-translate-y-0.5",
        "dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700",
        service.emergency && "border-red-200 dark:border-red-900/60"
      )}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl text-xl shrink-0",
              category?.bgColor ?? "bg-slate-100 dark:bg-slate-800"
            )}
          >
            {service.icon}
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
              {service.name}
            </h3>
            {category && (
              <p className={cn("text-xs font-medium", category.color)}>
                {category.name}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onClick={handleCopy}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors"
            title="Copy link"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
          <button
            onClick={handleFav}
            className={cn(
              "rounded-lg p-1.5 transition-colors",
              isFavorite
                ? "text-red-500 hover:text-red-600"
                : "text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            )}
            title={isFavorite ? "Remove from favourites" : "Add to favourites"}
          >
            <Heart className={cn("h-3.5 w-3.5", isFavorite && "fill-current")} />
          </button>
        </div>
      </div>

      {/* Description */}
      <p className="line-clamp-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
        {service.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto">
        <div className="flex flex-wrap gap-1">
          {service.emergency && (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-600 dark:bg-red-950/40 dark:text-red-400">
              <AlertCircle className="h-3 w-3" />
              Emergency
            </span>
          )}
          {service.badge && (
            <Badge variant="default" className="text-xs">
              {service.badge}
            </Badge>
          )}
        </div>
        <ExternalLink className="h-3.5 w-3.5 text-slate-300 group-hover:text-blue-500 transition-colors shrink-0" />
      </div>
    </a>
  );
}
