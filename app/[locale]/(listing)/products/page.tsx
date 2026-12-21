import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { CategoryFilters } from "@/components/category-filters";
import { ResultAnnouncer } from "@/components/result-announcer";
import { getMessages } from "@/lib/i18n";
import {
  getProducts,
  isLocale,
  paginateProducts,
  type Category,
} from "@/lib/products";
import { productHref } from "@/lib/urls";

const PAGE_SIZE = 12;

interface ListingPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string | string[]; page?: string | string[] }>;
}

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

const categories: Category[] = [
  "hearing-aids",
  "earbuds",
  "headphones",
  "hearing-protection",
  "accessories",
];

export default async function ProductsPage({ params, searchParams }: ListingPageProps) {
  const [{ locale: candidate }, query] = await Promise.all([params, searchParams]);
  if (!isLocale(candidate)) notFound();

  const messages = getMessages(candidate);
  const rawCategory = firstValue(query.category);
  const category = categories.find((item) => item === rawCategory);
  const rawPage = Number.parseInt(firstValue(query.page) ?? "1", 10);
  const filtered = getProducts(candidate).filter(
    (product) => category === undefined || product.category === category,
  );
  const page = paginateProducts(filtered, rawPage, PAGE_SIZE);
  const announcement = messages.showing(filtered.length);

  return (
    <main>
      <header className="site-header">
        <Link className="brand" href={`/${candidate}/products`} aria-label={messages.brand}>
          <span>{messages.brand}</span>
        </Link>
      </header>

      <section className="catalogue-shell">
        <div className="catalogue-intro">
          <h1>{messages.listingTitle}</h1>
          <p className="intro-copy">{messages.listingIntro}</p>
        </div>

        <CategoryFilters locale={candidate} selected={category} messages={messages} />
        <div className="results-row">
          <ResultAnnouncer
            count={filtered.length}
            filterKey={category ?? "all"}
            message={announcement}
          />
          {category ? (
            <p className="active-filter-note">
              <span className="active-dot" aria-hidden="true" />
              {messages.categories[category]}
            </p>
          ) : null}
        </div>

        {page.items.length === 0 ? (
          <section className="empty-state" aria-labelledby="empty-title">
            <span className="empty-orbit" aria-hidden="true">
              ♪
            </span>
            <h2 id="empty-title">{messages.emptyTitle}</h2>
            <p>{messages.emptyBody}</p>
          </section>
        ) : (
          <div className="product-grid">
            {page.items.map((product, index) => (
              <article className="product-card" key={product.slug}>
                <Link
                  className="product-image-link"
                  href={productHref(candidate, product.slug, category, page.currentPage)}
                  aria-label={`${product.name} — ${messages.details}`}
                >
                  <Image
                    className="product-image"
                    src={product.image.url}
                    alt={product.image.alt}
                    width={product.image.width}
                    height={product.image.height}
                    sizes="(max-width: 640px) calc(100vw - 2.25rem), (max-width: 1024px) calc((100vw - 4.375rem) / 2), (max-width: 1280px) calc((100vw - 7.125rem) / 4), 292px"
                    fetchPriority={index === 0 ? "high" : undefined}
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </Link>
                <div className="product-card-body">
                  <p className="product-category">{messages.categories[product.category]}</p>
                  <h2>
                    <Link href={productHref(candidate, product.slug, category, page.currentPage)}>
                      {product.name}
                    </Link>
                  </h2>
                  <p className="product-summary">{product.summary}</p>
                  <div className="product-card-footer">
                    <p className="product-price">
                      {new Intl.NumberFormat(candidate, {
                        style: "currency",
                        currency: product.currency,
                      }).format(product.price)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {page.totalPages > 1 ? (
          <nav className="pagination" aria-label="Product pagination">
            {page.currentPage > 1 ? (
              <Link
                className="pagination-link"
                href={`/${candidate}/products?${new URLSearchParams({
                  ...(category ? { category } : {}),
                  page: String(page.currentPage - 1),
                })}`}
              >
                <ArrowLeftIcon className="pagination-icon" aria-hidden="true" />
                {messages.previous}
              </Link>
            ) : (
              <span className="pagination-link pagination-disabled" aria-disabled="true">
                <ArrowLeftIcon className="pagination-icon" aria-hidden="true" />
                {messages.previous}
              </span>
            )}
            <span className="pagination-status">
              {messages.page(page.currentPage, page.totalPages)}
            </span>
            {page.currentPage < page.totalPages ? (
              <Link
                className="pagination-link"
                href={`/${candidate}/products?${new URLSearchParams({
                  ...(category ? { category } : {}),
                  page: String(page.currentPage + 1),
                })}`}
              >
                {messages.next}
                <ArrowRightIcon className="pagination-icon" aria-hidden="true" />
              </Link>
            ) : (
              <span className="pagination-link pagination-disabled" aria-disabled="true">
                {messages.next}
                <ArrowRightIcon className="pagination-icon" aria-hidden="true" />
              </span>
            )}
          </nav>
        ) : null}
      </section>
      <footer className="site-footer">
        <span>{messages.brand}</span>
      </footer>
    </main>
  );
}
