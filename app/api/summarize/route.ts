import { getMessages } from "@/lib/i18n";
import { findProduct, isLocale } from "@/lib/products";

export async function POST(request: Request) {
  let body: { slug?: unknown; locale?: unknown };
  try {
    body = (await request.json()) as { slug?: unknown; locale?: unknown };
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (typeof body.slug !== "string" || body.slug.length === 0) {
    return Response.json({ error: "A product slug is required." }, { status: 400 });
  }
  if (typeof body.locale !== "string" || !isLocale(body.locale)) {
    return Response.json({ error: "A supported locale is required." }, { status: 400 });
  }

  const product = findProduct(body.slug, body.locale);
  if (!product) {
    return Response.json({ error: "Product not found." }, { status: 404 });
  }
  if (product.name.includes("Fail")) {
    return Response.json({ error: "A summary could not be created for this product." }, { status: 500 });
  }

  const messages = getMessages(body.locale);
  const category = messages.categories[product.category];
  const chunks = [
    `${messages.summaryIntro(product.name, category, product.price)} `,
    `${product.summary} `,
    messages.summaryAdvice,
  ];
  const encoder = new TextEncoder();
  let index = 0;
  let cancelled = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let releaseWait: (() => void) | undefined;

  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (cancelled) return;
      if (index > 0) {
        await new Promise<void>((resolve) => {
          releaseWait = resolve;
          timer = setTimeout(() => {
            releaseWait = undefined;
            timer = undefined;
            resolve();
          }, 150);
        });
      }

      if (cancelled) return;
      controller.enqueue(encoder.encode(chunks[index]));
      index += 1;
      if (index === chunks.length) controller.close();
    },
    cancel() {
      cancelled = true;
      if (timer) clearTimeout(timer);
      releaseWait?.();
      timer = undefined;
      releaseWait = undefined;
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
