import type { Category } from "./products";

export function listingHref(
  locale: string,
  category: Category | undefined,
  page: number,
): string {
  const search = new URLSearchParams();
  search.set("category", category ?? "");
  search.set("page", String(page));
  return `/${locale}/products?${search.toString()}`;
}

export function productHref(
  locale: string,
  slug: string,
  category: Category | undefined,
  page: number,
): string {
  const search = new URLSearchParams();
  search.set("category", category ?? "");
  search.set("page", String(page));
  return `/${locale}/products/${slug}?${search.toString()}`;
}
