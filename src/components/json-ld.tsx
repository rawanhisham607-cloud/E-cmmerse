import { siteUrl } from "@/lib/catalog";
export function JsonLd({ value }: { value: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(value).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function CrumbSchema({ items }: { items: [string, string?][] }) {
  return (
    <JsonLd
      value={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [["Home", "/"], ...items].map(([name, url], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: siteUrl() + (url || ""),
        })),
      }}
    />
  );
}
