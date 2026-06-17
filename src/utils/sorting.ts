import type { Watch } from "@/types/watch/product";

export type SortOption =
  | "price-asc"
  | "price-desc"
  | "year-newest"
  | "year-oldest"
  | "name-az"
  | "name-za";

export function sortWatches(watches: Watch[], sortBy: SortOption): Watch[] {
  return [...watches].sort((a, b) => {
    switch (sortBy) {
      case "price-asc":
        return a.commercialInfo.price - b.commercialInfo.price;
      case "price-desc":
        return b.commercialInfo.price - a.commercialInfo.price;
      case "year-newest":
        return b.coreInfo.year - a.coreInfo.year;
      case "year-oldest":
        return a.coreInfo.year - b.coreInfo.year;
      case "name-az":
        return a.coreInfo.name.localeCompare(b.coreInfo.name);
      case "name-za":
        return b.coreInfo.name.localeCompare(a.coreInfo.name);
      default:
        return 0;
    }
  });
}
