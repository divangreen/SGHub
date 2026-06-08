"use client";
import { useLocalStorage } from "./useLocalStorage";

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<string[]>("sghub-favorites", []);

  const toggle = (id: string) =>
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );

  const isFavorite = (id: string) => favorites.includes(id);

  return { favorites, toggle, isFavorite };
}

export function useRecentlyVisited() {
  const [recent, setRecent] = useLocalStorage<string[]>("sghub-recent", []);

  const add = (id: string) =>
    setRecent((prev) => [id, ...prev.filter((r) => r !== id)].slice(0, 10));

  return { recent, add };
}
