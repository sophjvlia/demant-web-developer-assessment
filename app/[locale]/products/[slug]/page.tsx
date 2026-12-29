import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { SummarizePanel } from "@/components/summarize-panel";
import { getMessages } from "@/lib/i18n";
import { getProducts, isLocale, type Category } from "@/lib/products";
import { listingHref } from "@/lib/urls";

interface ProductDetailProps {
  params: Promise<{ locale: string; slug: string }>;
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

export default async function ProductDetailPage({
  params,
  searchParams,
}: ProductDetailProps) {
  const [{ locale: candidate, slug }, query] = await Promise.all([params, searchParams]);
  if (!isLocale(candidate)) notFound();

  const product = getProducts(candidate).find((item) => item.slug === slug);
  if (!product) notFound();

  const messages = getMessages(candidate);
  const rawCategory = firstValue(query.category);
  const category = categories.find((item) => item === rawCategory);
  const requestedPage = Number.parseInt(firstValue(query.page) ?? "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const backHref = listingHref(candidate, category, page);
  const formattedPrice = new Intl.NumberFormat(candidate, {
    style: "currency",
    currency: product.currency,
  }).format(product.price);

  return (
    <main>
      <header className="site-header">
        <Link className="brand" href={`/${candidate}/products`} aria-label={messages.brand}>
          <span>{messages.brand}</span>
        </Link>
      </header>

      <article className="detail-shell">
        <Link className="detail-back-mobile" href={backHref}>
          <ArrowLeftIcon className="back-icon" aria-hidden="true" />
          {messages.back}
        </Link>
        <div className="detail-grid">
          <div className="detail-image-frame">
            <Image
              className="detail-image"
              src={product.image.url}
              alt={product.image.alt}
              width={product.image.width}
              height={product.image.height}
              sizes="(max-width: 640px) calc(100vw - 2.25rem), (max-width: 700px) 45vw, (max-width: 1024px) 47vw, 580px"
              fetchPriority="high"
              priority
            />
          </div>
          <div className="detail-copy">
            <Link className="back-link detail-back-desktop" href={backHref}>
              <ArrowLeftIcon className="back-icon" aria-hidden="true" />
              {messages.back}
            </Link>
            <p className="eyebrow">{messages.categories[product.category]}</p>
            <h1>{product.name}</h1>
            <p className="detail-summary">{product.summary}</p>
            <p className="detail-price">{formattedPrice}</p>
            <p className="detail-includes">Inclusive of applicable taxes · Ships across Malaysia</p>
            <div className="detail-rule" />
            <SummarizePanel
              slug={product.slug}
              locale={candidate}
              labels={{
                summarize: messages.summarize,
                cancel: messages.cancel,
                retry: messages.retry,
                waiting: messages.waiting,
                summaryError: messages.summaryError,
                cancelled: messages.cancelled,
                summaryLabel: messages.summaryLabel,
              }}
            />
          </div>
        </div>
      </article>
      <footer className="site-footer">
        <span>{messages.brand}</span>
      </footer>
    </main>
  );
}
