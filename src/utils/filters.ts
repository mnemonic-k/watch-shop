import type { Maybe } from "@/types/common";
import type { WatchFilters } from "@/types/filters";
import type { Watch } from "@/types/watch/product";

export function activeFiltersCount(filters: WatchFilters): number {
  const {
    brands,
    collections,
    conditions,
    movements,
    caseMaterials,
    limitedEdition,
  } = filters;

  const count = [
    brands,
    collections,
    conditions,
    movements,
    caseMaterials,
  ].reduce((acc, filter) => (acc += filter.size), 0);

  return count + (limitedEdition ? 1 : 0);
}

const allows = (filterSet: Set<string>, value?: string): boolean => {
  if (!filterSet.size) return true;

  return !!value && filterSet.has(value);
};

const allowsRange = (
  filterRange: [number, number],
  value?: Maybe<number>,
): boolean => {
  if (!value) return true;
  const [min, max] = filterRange;
  return value >= min && value <= max;
};

const limitedEditionFilter = (
  limitedEditionFilter: boolean,
  value: boolean,
): boolean => (limitedEditionFilter ? value === true : true);

export function proccessFilters(
  products: Watch[],
  filters: WatchFilters,
): Watch[] {
  const {
    brands,
    collections,
    conditions,
    movements,
    caseMaterials,
    caseDiameter,
    priceRange,
    yearRange,
    limitedEdition,
  } = filters;

  return products.filter((watch) => {
    const { brand, collection, year } = watch.coreInfo;
    const { price, condition, isLimitedEdition } = watch.commercialInfo;

    return (
      allows(brands, brand) &&
      allows(collections, collection) &&
      allows(conditions, condition) &&
      allows(movements, watch.movement?.movementType) &&
      allows(caseMaterials, watch.case?.caseMaterial) &&
      allowsRange(caseDiameter, watch.case?.caseDiameter) &&
      allowsRange(priceRange, price) &&
      allowsRange(yearRange, year) &&
      limitedEditionFilter(limitedEdition, isLimitedEdition)
    );
  });
}
