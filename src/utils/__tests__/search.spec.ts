import type { Watch } from "@/types/watch/product";
import { searchProducts } from "../search";

describe("searchProducts", () => {
  const products: Watch[] = [
    {
      id: 1,
      coreInfo: {
        brand: "Rolex",
        collection: "Submariner",
        model: "126610LN",
        name: "Submariner Date",
        year: 2023,
      },
      commercialInfo: {
        price: 15000,
        currency: "USD",
        condition: "New",
        isLimitedEdition: false,
      },
    },
    {
      id: 2,
      coreInfo: {
        brand: "Patek Philippe",
        collection: "Nautilus",
        model: "5711/1A-010",
        name: "Nautilus",
        year: 2021,
      },
      commercialInfo: {
        price: 15000,
        currency: "USD",
        condition: "New",
        isLimitedEdition: false,
      },
    },
  ];

  it("should search by brand", () => {
    const q = "Rolex";
    const result = searchProducts(products, q);
    expect(result).toEqual([products[0]]);
  });

  it("should search by name", () => {
    const q = "Submariner Date";
    const result = searchProducts(products, q);
    expect(result).toEqual([products[0]]);
  });

  it("should search by collection", () => {
    const q = "Nautilus";
    const result = searchProducts(products, q);
    expect(result).toEqual([products[1]]);
  });

  it("should return all products if searchValue is empty", () => {
    const q = "    ";
    const result = searchProducts(products, q);
    expect(result).toEqual(products);
  });
});
