export default function Loading() {
  return (
    <div className="container page-content" aria-label="Loading">
      <div className="skeleton" style={{ height: 45, marginBottom: 20 }} />
      <div className="product-grid">
        {Array.from({ length: 10 }, (_, i) => (
          <div className="skeleton" key={i} style={{ aspectRatio: "1/1" }} />
        ))}
      </div>
    </div>
  );
}
