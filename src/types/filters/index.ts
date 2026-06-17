export type WatchFilters = {
  brands: Set<string>;
  collections: Set<string>;
  conditions: Set<string>;
  movements: Set<string>;
  caseMaterials: Set<string>;
  caseDiameter: [number, number];
  priceRange: [number, number];
  yearRange: [number, number];
  currency: string;
  limitedEdition: boolean;
};
