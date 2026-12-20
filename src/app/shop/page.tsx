import { Box } from "lucide-react";
import Link from "next/link";
import { getAllProducts as products } from "@/api/services/routemisr.service";
import { Banner, Empty } from "@/components/shared";
import { ProductGrid } from "@/app/_components/ProductCard/ProductCard";
import { getPageMetadata } from "@/lib/page-metadata";
export function generateMetadata() {
  return getPageMetadata(["shop"]);
}
export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const catalog = await products();
  const deals = query.deal === "1";
  const all = deals
    ? catalog.filter(
        (product) =>
          product.priceAfterDiscount != null &&
          product.priceAfterDiscount < product.price,
      )
    : catalog;
  const page = Math.max(1, Number(query.page) || 1),
    size = 40;
  const list = all.slice((page - 1) * size, page * size);
  return (
    <>
      <Banner
        title={deals ? "Deals" : "All Products"}
        subtitle={
          deals
            ? "Explore products with special prices"
            : "Explore our complete product collection"
        }
        icon={Box}
        crumbs={[[deals ? "Deals" : "All Products"]]}
      />
      <div className="container page-content">
        <div className="toolbar">
          <b>Showing {list.length} products</b>
          <Link className="text-link" href={deals ? "/shop" : "/shop?deal=1"}>
            {deals ? "View all products" : "View deals"}
          </Link>
        </div>
        {list.length ? (
          <ProductGrid items={list} />
        ) : (
          <Empty title="No products found" description="Try another page." />
        )}
        <div className="toolbar">
          {page > 1 && (
            <Link
              className="text-link"
              href={"/shop?page=" + (page - 1) + (deals ? "&deal=1" : "")}
            >
              ← Previous
            </Link>
          )}
          {page * size < all.length && (
            <Link
              className="text-link"
              href={"/shop?page=" + (page + 1) + (deals ? "&deal=1" : "")}
            >
              Next →
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
