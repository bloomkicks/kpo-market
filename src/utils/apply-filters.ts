import type { Product } from '@/types';

const parsePrice = (raw: string | null, fallback: number): number => {
  if (raw === null) return fallback;
  const n = Number(raw);
  return Number.isFinite(n) ? n : fallback;
};

export const applyFilters = (params: URLSearchParams, products: Product[]): Product[] => {
  const sortBy = params.get("sort-by");
  const lowestPrice = parsePrice(params.get("lowest"), 0);
  const highestPrice = parsePrice(params.get("highest"), Infinity);
  const search = params.get("search")?.toLowerCase().replaceAll(" ", "");

  let newProducts = products.filter(product =>
  (lowestPrice <= product.price && product.price <= highestPrice &&
    (!search || product.title.toLowerCase().replaceAll(" ", "").includes(search))))

  if (!sortBy) return newProducts

  return newProducts.sort((a, b) => {
    const coefficient = sortBy.includes("ascend") ? -1 : 1;
    if (sortBy === "new")
      return b.createdAt.localeCompare(a.createdAt);

    return coefficient * (b.price - a.price);
  })
}