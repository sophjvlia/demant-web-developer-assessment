import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="not-found-page">
      <p className="eyebrow">Demant Audio</p>
      <span className="not-found-code">404</span>
      <h1>We couldn't find that product</h1>
      <p>
        It may have moved or is no longer available. Browse the catalogue to discover something
        new.
      </p>
      <Link className="button button-primary" href="/en-MY/products">
        Browse products
      </Link>
    </main>
  );
}
