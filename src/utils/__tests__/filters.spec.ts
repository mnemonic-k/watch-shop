import { defaultFilters } from "@/data/filters";
import { activeFiltersCount, proccessFilters } from "../filters";
import type { Watch } from "@/types/watch/product";

describe("activeFiltersCount", () => {
  it("returns 0 for empty filters", () => {
    expect(activeFiltersCount(defaultFilters)).toBe(0);
  });

  it("counts selected filters", () => {
    const filters = {
      ...defaultFilters,
      brands: new Set(["Rolex"]),
      conditions: new Set(["New"]),
    };

    expect(activeFiltersCount(filters)).toBe(2);
  });

  it("counts limited edition filter", () => {
    const filters = {
      ...defaultFilters,
      limitedEdition: true,
    };

    expect(activeFiltersCount(filters)).toBe(1);
  });
});

describe("proccessFilters", () => {
  const watches = [
    {
      coreInfo: {
        brand: "Rolex",
        collection: "Submariner",
        year: 2023,
      },
      commercialInfo: {
        price: 10000,
        condition: "New",
        isLimitedEdition: false,
      },
      movement: {
        movementType: "Automatic",
      },
      case: {
        caseMaterial: "Stainless Steel",
        caseDiameter: 41,
      },
    },
    {
      coreInfo: {
        brand: "Omega",
        collection: "Speedmaster",
        year: 2020,
      },
      commercialInfo: {
        price: 5000,
        condition: "Pre-owned",
        isLimitedEdition: true,
      },
      movement: {
        movementType: "Manual",
      },
      case: {
        caseMaterial: "Titanium",
        caseDiameter: 42,
      },
    },
  ] as Watch[];

  it("should return all watches when no filters are active", () => {
    const result = proccessFilters(watches, defaultFilters);

    expect(result).toHaveLength(2);
  });

  it("should filter by brand", () => {
    const result = proccessFilters(watches, {
      ...defaultFilters,
      brands: new Set(["Rolex"]),
    });

    expect(result).toHaveLength(1);
    expect(result[0].coreInfo.brand).toBe("Rolex");
  });

  it("should filter by collection", () => {
    const result = proccessFilters(watches, {
      ...defaultFilters,
      collections: new Set(["Speedmaster"]),
    });

    expect(result).toHaveLength(1);
    expect(result[0].coreInfo.collection).toBe("Speedmaster");
  });

  it("should filter by condition", () => {
    const result = proccessFilters(watches, {
      ...defaultFilters,
      conditions: new Set(["New"]),
    });

    expect(result).toHaveLength(1);
  });

  it("should filter by price range", () => {
    const result = proccessFilters(watches, {
      ...defaultFilters,
      priceRange: [0, 6000],
    });

    expect(result).toHaveLength(1);
    expect(result[0].commercialInfo.price).toBe(5000);
  });

  it("should filter by year range", () => {
    const result = proccessFilters(watches, {
      ...defaultFilters,
      yearRange: [2022, 2024],
    });

    expect(result).toHaveLength(1);
    expect(result[0].coreInfo.year).toBe(2023);
  });

  it("should filter limited edition watches", () => {
    const result = proccessFilters(watches, {
      ...defaultFilters,
      limitedEdition: true,
    });

    expect(result).toHaveLength(1);
    expect(result[0].commercialInfo.isLimitedEdition).toBe(true);
  });

  it("should handle multiple filters together", () => {
    const result = proccessFilters(watches, {
      ...defaultFilters,
      brands: new Set(["Omega"]),
      limitedEdition: true,
    });

    expect(result).toHaveLength(1);
    expect(result[0].coreInfo.brand).toBe("Omega");
  });
});
