"use client";
export default function ErrorPage({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="container page-content">
      <div className="panel empty">
        <h1 className="page-title">Something went wrong</h1>
        <p>We couldn’t load this page. Please try again.</p>
        <button className="primary" onClick={reset}>
          Try again
        </button>
      </div>
    </div>
  );
}
