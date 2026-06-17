import { useMemo, useState } from "react";
import type { Watch } from "@/types/watch/product";
import { sortWatches, type SortOption } from "@/utils/sorting";

type Props = {
  items: Watch[];
};

export function useSorting({ items }: Props) {
  const [sortValue, setSortValue] = useState<SortOption>("name-az");

  const sortedItems = useMemo(() => {
    return sortWatches(items, sortValue);
  }, [items, sortValue]);

  return {
    sortedItems,
    setSortValue,
    sortValue,
  };
}
