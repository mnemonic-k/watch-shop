import { useState, useMemo } from "react";
import type { Watch } from "@/types/watch/product";
import { searchProducts } from "@/utils/search";

export function useWatchSearch(watches: Watch[]) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () => searchProducts(watches, query),
    [query, watches],
  );

  return { query, setQuery, filtered };
}
