// sorting.spec.ts

import type { Watch } from "@/types/watch/product";
import { sortWatches } from "../sorting";

describe("sortWatches", () => {
  const watches = [
    {
      coreInfo: {
        name: "Omega Speedmaster",
        year: 2020,
      },
      commercialInfo: {
        price: 5000,
      },
    },
    {
      coreInfo: {
        name: "Rolex Submariner",
        year: 2023,
      },
      commercialInfo: {
        price: 10000,
      },
    },
    {
      coreInfo: {
        name: "Audemars Piguet Royal Oak",
        year: 2018,
      },
      commercialInfo: {
        price: 20000,
      },
    },
  ] as Watch[];

  it("sorts by price ascending", () => {
    const result = sortWatches([...watches], "price-asc");

    expect(result.map((w) => w.commercialInfo.price)).toEqual([
      5000, 10000, 20000,
    ]);
  });

  it("sorts by price descending", () => {
    const result = sortWatches([...watches], "price-desc");

    expect(result.map((w) => w.commercialInfo.price)).toEqual([
      20000, 10000, 5000,
    ]);
  });

  it("sorts by newest year first", () => {
    const result = sortWatches([...watches], "year-newest");

    expect(result.map((w) => w.coreInfo.year)).toEqual([2023, 2020, 2018]);
  });

  it("sorts by oldest year first", () => {
    const result = sortWatches([...watches], "year-oldest");

    expect(result.map((w) => w.coreInfo.year)).toEqual([2018, 2020, 2023]);
  });

  it("sorts names alphabetically", () => {
    const result = sortWatches([...watches], "name-az");

    expect(result.map((w) => w.coreInfo.name)).toEqual([
      "Audemars Piguet Royal Oak",
      "Omega Speedmaster",
      "Rolex Submariner",
    ]);
  });

  it("sorts names reverse alphabetically", () => {
    const result = sortWatches([...watches], "name-za");

    expect(result.map((w) => w.coreInfo.name)).toEqual([
      "Rolex Submariner",
      "Omega Speedmaster",
      "Audemars Piguet Royal Oak",
    ]);
  });
});
