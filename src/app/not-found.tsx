import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container page-content">
      <div className="panel empty">
        <h1 className="page-title">Page not found</h1>
        <p>We couldn’t find the page you requested.</p>
        <Link className="primary" href="/">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
