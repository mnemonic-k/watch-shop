import { useEffect, useState, type ReactElement } from "react";
import type { Watch } from "../types/watch/product";
import { WatchCard } from "./ProductCard";
import { WatchSearch } from "./WatchSearch";
import { WatchFilterSidebar } from "./filters/WatchFilterSidebar";
import { useWatchFilters } from "./hooks/useWatchFilters";
import { usePagination } from "./hooks/usePagination";
import { PaginationComponent } from "./Pagination";
import { WatchSort } from "./WatchSort";

import { products } from "../data/products";
import { WatchCardSkeleton } from "./ProductCardSkeleton";

export const defaultFilters = {
  brands: new Set<string>(),
  collections: new Set<string>(),
  conditions: new Set<string>(),
  movements: new Set<string>(),
  caseMaterials: new Set<string>(),
  caseDiameter: [0, Infinity] as [number, number],
  priceRange: [0, Infinity] as [number, number],
  yearRange: [0, Infinity] as [number, number],
  currency: "USD",
  limitedEdition: false,
};

export default function ProductList(): ReactElement {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const {
    filtered,
    query,
    filters,
    setFilters,
    setQuery,
    sortValue,
    setSortValue,
  } = useWatchFilters(products);

  const {
    paginatedItems,
    totalPages,
    currentPage,
    setPage,
    hasPrevPage,
    hasNextPage,
  } = usePagination<Watch>({
    items: filtered,
    pageSize: 5,
  });

  return (
    <div className="py-12 px-6 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Catalog</h1>
          <p className="text-muted-foreground">
            Discover our exclusive collection of luxury watches.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <WatchSearch
            value={query}
            onChange={setQuery}
            total={products.length}
            filtered={filtered.length}
          />
          <WatchSort value={sortValue} onChange={setSortValue} />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="flex-1 min-w-0 order-2 lg:order-1">
          {isLoading ? (
            <WatchCardSkeleton count={6} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {paginatedItems.map((product) => (
                <WatchCard key={product.id} watch={product} />
              ))}
            </div>
          )}

          <div className="mt-12">
            <PaginationComponent
              totalPages={totalPages}
              currentPage={currentPage}
              setPage={setPage}
              hasPrevPage={hasPrevPage}
              hasNextPage={hasNextPage}
            />
          </div>
        </div>

        <div className="w-full lg:w-[260px] order-1 lg:order-2">
          <WatchFilterSidebar
            filters={filters}
            onChange={setFilters}
            totalCount={products.length}
            filteredCount={filtered.length}
          />
        </div>
      </div>
    </div>
  );
}
