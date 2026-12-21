import { describe, expect, it } from "vitest";
import { getProducts, paginateProducts } from "@/lib/products";

describe("product pagination", () => {
  it("returns the requested page slice", () => {
    const products = getProducts("en-MY");
    const page = paginateProducts(products, 2, 12);

    expect(page.currentPage).toBe(2);
    expect(page.totalPages).toBe(3);
    expect(page.items).toEqual(products.slice(12, 24));
  });
});
