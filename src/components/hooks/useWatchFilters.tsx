import { useState, useMemo } from "react";
import type { Watch } from "@/types/watch/product";
import { type WatchFilters } from "@/types/filters";
import { proccessFilters } from "@/utils/filters";
import { defaultFilters } from "../ProductList";
import { useWatchSearch } from "./useWatchSearch";
import { useSorting } from "./useSorting";

export function useWatchFilters(watches: Watch[]) {
  const {
    query,
    setQuery,
    filtered: filterdBySearch,
  } = useWatchSearch(watches);

  const [filters, setFilters] = useState<WatchFilters>(defaultFilters);

  const filtered = useMemo(() => {
    return proccessFilters(filterdBySearch, filters);
  }, [filterdBySearch, filters]);

  const { sortedItems, sortValue, setSortValue } = useSorting({ items: filtered });

  return {
    filtered: sortedItems,
    query,
    filters,
    setQuery,
    setFilters,
    sortValue,
    setSortValue,
  };
}
