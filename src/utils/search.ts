import type { Watch } from "@/types/watch/product";

export function searchProducts(products: Watch[], input: string): Watch[] {
  const q = input.toLowerCase().trim();
  if (!q) return products;

  const watches = products.filter((w) => {
    const { brand, collection, name } = w.coreInfo;
    return [brand, name, collection].some((v) => v.toLowerCase().includes(q));
  });

  return watches;
}
