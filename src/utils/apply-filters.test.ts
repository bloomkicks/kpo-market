import { describe, it, expect } from "vitest";
import { applyFilters } from "./apply-filters";
import type { Product } from "@/types";

const makeProduct = (overrides: Partial<Product> = {}): Product =>
  ({
    productId: "1",
    title: "iPhone",
    price: 100,
    createdAt: "2024-01-01",
    ...overrides,
  }) as Product;

describe("applyFilters", () => {
  it("фильтрует по диапазону цены", () => {
    const products = [
      makeProduct({ productId: "1", price: 50 }),
      makeProduct({ productId: "2", price: 150 }),
      makeProduct({ productId: "3", price: 250 }),
    ];
    const params = new URLSearchParams("lowest=100&highest=200");

    const result = applyFilters(params, products);

    expect(result.map((p) => p.productId)).toEqual(["2"]);
  });

  it("не ломается на NaN в параметрах (невалидный lowest)", () => {
    const products = [makeProduct({ productId: "1", price: 100 })];
    const params = new URLSearchParams("lowest=abc");

    const result = applyFilters(params, products);

    expect(result).toHaveLength(1);
  });

  it("ищет по title без учёта регистра", () => {
    const products = [
      makeProduct({ productId: "1", title: "iPhone 15" }),
      makeProduct({ productId: "2", title: "Samsung" }),
    ];
    const params = new URLSearchParams("search=iphone");

    const result = applyFilters(params, products);

    expect(result.map((p) => p.productId)).toEqual(["1"]);
  });

  it("сортирует по цене по возрастанию", () => {
    const products = [
      makeProduct({ productId: "1", price: 300 }),
      makeProduct({ productId: "2", price: 100 }),
      makeProduct({ productId: "3", price: 200 }),
    ];
    const params = new URLSearchParams("sort-by=price-ascend");

    const result = applyFilters(params, products);

    expect(result.map((p) => p.price)).toEqual([100, 200, 300]);
  });

  it("сортирует по цене по убыванию", () => {
    const products = [
      makeProduct({ productId: "1", price: 100 }),
      makeProduct({ productId: "2", price: 300 }),
      makeProduct({ productId: "3", price: 200 }),
    ];
    const params = new URLSearchParams("sort-by=price-descend");

    const result = applyFilters(params, products);

    expect(result.map((p) => p.price)).toEqual([300, 200, 100]);
  });

  it("сортирует по новизне", () => {
    const products = [
      makeProduct({ productId: "1", createdAt: "2024-01-01" }),
      makeProduct({ productId: "2", createdAt: "2024-06-01" }),
      makeProduct({ productId: "3", createdAt: "2024-03-01" }),
    ];
    const params = new URLSearchParams("sort-by=new");

    const result = applyFilters(params, products);

    expect(result.map((p) => p.productId)).toEqual(["2", "3", "1"]);
  });
});