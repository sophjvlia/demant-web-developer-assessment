export default function ProductsLoading() {
  return (
    <main className="loading-shell" aria-label="Loading products" aria-busy="true">
      <div className="loading-heading">
        <span className="skeleton skeleton-kicker" />
        <span className="skeleton skeleton-title" />
        <span className="skeleton skeleton-copy" />
      </div>
      <div className="loading-filters">
        {Array.from({ length: 5 }, (_, index) => (
          <span className="skeleton skeleton-chip" key={index} />
        ))}
      </div>
      <div className="loading-grid">
        {Array.from({ length: 8 }, (_, index) => (
          <div className="skeleton-card" key={index}>
            <span className="skeleton skeleton-image" />
            <span className="skeleton skeleton-line" />
            <span className="skeleton skeleton-line skeleton-line-short" />
          </div>
        ))}
      </div>
    </main>
  );
}
