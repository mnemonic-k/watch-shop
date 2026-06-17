import type { WatchFilters } from "@/types/filters";

export const defaultFilters: WatchFilters = {
  brands: new Set<string>(),
  collections: new Set<string>(),
  conditions: new Set<string>(),
  movements: new Set<string>(),
  caseMaterials: new Set<string>(),
  caseDiameter: [20, 55],
  priceRange: [0, 500000],
  yearRange: [1950, 2024],
  currency: "USD",
  limitedEdition: false,
};
