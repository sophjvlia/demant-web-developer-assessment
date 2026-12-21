import Link from "next/link";

export default function LocaleNotFound() {
  return (
    <main className="not-found-page">
      <p className="eyebrow">Demant Audio</p>
      <span className="not-found-code">404</span>
      <h1>This page isn&apos;t available</h1>
      <p>The locale or page you requested isn&apos;t available. Browse our catalogue instead.</p>
      <Link className="button button-primary" href="/en-MY/products">
        Browse products
      </Link>
    </main>
  );
}
