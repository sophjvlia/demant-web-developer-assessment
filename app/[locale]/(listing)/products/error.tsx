"use client";

interface ProductsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ProductsError({ error, reset }: ProductsErrorProps) {
  return (
    <main className="error-page" role="alert">
      <p className="eyebrow">Catalogue</p>
      <h1>We couldn't load the products</h1>
      <p>Something went wrong while preparing this collection. Please try again.</p>
      {error.digest ? <p className="error-reference">Reference: {error.digest}</p> : null}
      <button className="button button-primary" type="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
