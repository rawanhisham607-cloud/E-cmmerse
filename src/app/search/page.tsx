import {
  getAllCategories as categories,
  getAllBrands as brands,
  getAllProducts as products,
} from "@/api/services/routemisr.service";
import { priceOf } from "@/lib/catalog";
import { Breadcrumbs, Empty } from "@/components/shared";
import { ProductGrid } from "@/app/_components/ProductCard/ProductCard";
import { Filters } from "@/components/search-filters";
import { getPageMetadata } from "@/lib/page-metadata";
export function generateMetadata() {
  return getPageMetadata(["search"]);
}
export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;

  const [all, c, b] = await Promise.all([products(), categories(), brands()]);
  const one = (k: string) =>
    typeof query[k] === "string" ? (query[k] as string) : "";
  const many = (k: string) =>
    Array.isArray(query[k]) ? (query[k] as string[]) : one(k) ? [one(k)] : [];
  const q = one("q").slice(0, 200).trim(),
    term = q.toLowerCase();
  const mobileQuery =
    /^(mobile|mobiles|mobile phone|smartphone|smartphones)$/.test(term);
  const mobileAccessory = (title: string) =>
    /earbuds|galaxy buds|headphones|earphones|smartwatch/i.test(title);
  let list = all.filter(
    (p) =>
      [p.title, p.description, p.category?.name, p.brand?.name].some((v) =>
        v?.toLowerCase().includes(term),
      ) ||
      (mobileQuery && mobileAccessory(p.title)),
  );
  if (mobileQuery)
    list.sort(
      (a, b) =>
        Number(mobileAccessory(b.title)) - Number(mobileAccessory(a.title)),
    );
  if (many("category").length)
    list = list.filter((p) => many("category").includes(p.category?._id || ""));
  if (many("brand").length)
    list = list.filter((p) => many("brand").includes(p.brand?._id || ""));
  if (one("min")) list = list.filter((p) => priceOf(p) >= Number(one("min")));
  if (one("max")) list = list.filter((p) => priceOf(p) <= Number(one("max")));
  if (one("sort") === "low") list.sort((a, b) => priceOf(a) - priceOf(b));
  if (one("sort") === "high") list.sort((a, b) => priceOf(b) - priceOf(a));
  if (one("sort") === "rating")
    list.sort((a, b) => b.ratingsAverage - a.ratingsAverage);
  if (one("sort") === "new") list.sort((a, b) => b._id.localeCompare(a._id));
  return (
    <div className="container page-content">
      <Breadcrumbs items={[["Search Results"]]} />
      <h1 className="page-title">Search Results for “{q}”</h1>
      <p>We found {list.length} products for you</p>
      <div className="search-layout">
        <Filters categories={c} brands={b}>
          {list.length ? (
            <div className={one("view") === "list" ? "list-view" : ""}>
              <ProductGrid items={list} />
            </div>
          ) : (
            <Empty
              title="No Products Found"
              description="Try adjusting your search or filters to find what you’re looking for."
            />
          )}
        </Filters>
      </div>
    </div>
  );
}
