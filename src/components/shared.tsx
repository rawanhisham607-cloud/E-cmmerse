import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ChevronRight } from "lucide-react";
export function Breadcrumbs({ items }: { items: [string, string?][] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map(([name, url]) => (
        <span key={name} style={{ display: "contents" }}>
          <ChevronRight size={14} />
          {url ? <Link href={url}>{name}</Link> : <span>{name}</span>}
        </span>
      ))}
    </nav>
  );
}
export function Banner({
  title,
  subtitle,
  icon: Icon,
  crumbs,
  purple = false,
}: {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  crumbs: [string, string?][];
  purple?: boolean;
}) {
  return (
    <div className={"page-banner " + (purple ? "purple-banner" : "")}>
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <div className="banner-title">
          <span>
            <Icon size={26} />
          </span>
          <div>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export function Empty({
  title,
  description,
  href = "/shop",
  label = "Browse Products",
}: {
  title: string;
  description: string;
  href?: string;
  label?: string;
}) {
  return (
    <div className="panel empty">
      <h2>{title}</h2>
      <p>{description}</p>
      <Link className="primary" href={href}>
        {label} →
      </Link>
    </div>
  );
}
