import { getProducts, isLocale } from "@/lib/products";
import type { Locale } from "@/lib/products";

export function GET(request: Request) {
  const requestedLocale = new URL(request.url).searchParams.get("locale")?.trim();
  const locale = requestedLocale || "en-MY";

  if (!isLocale(locale)) {
    return Response.json({ error: `Unsupported locale: ${locale}` }, { status: 404 });
  }

  return Response.json({ locale: locale satisfies Locale, products: getProducts(locale) });
}
