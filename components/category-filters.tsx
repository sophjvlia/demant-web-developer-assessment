import Link from "next/link";
import { categories } from "@/lib/i18n";
import type { getMessages } from "@/lib/i18n";
import type { Category, Locale } from "@/lib/products";
import { listingHref } from "@/lib/urls";

interface CategoryFiltersProps {
  locale: Locale;
  selected: Category | undefined;
  messages: ReturnType<typeof getMessages>;
}

export function CategoryFilters({ locale, selected, messages }: CategoryFiltersProps) {
  return (
    <nav className="filter-bar" aria-label="Filter products by category">
      <div className="category-chips">
        <Link
          className={`category-chip${selected === undefined ? " category-chip-active" : ""}`}
          href={listingHref(locale, undefined, 1)}
          aria-current={selected === undefined ? "page" : undefined}
        >
          {messages.allCategories}
        </Link>
        {categories.map((category) => (
          <Link
            className={`category-chip${selected === category ? " category-chip-active" : ""}`}
            href={listingHref(locale, category, 1)}
            aria-current={selected === category ? "page" : undefined}
            key={category}
          >
            {messages.categories[category]}
          </Link>
        ))}
      </div>
    </nav>
  );
}
