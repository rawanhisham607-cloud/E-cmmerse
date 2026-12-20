import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllProducts as products } from "@/api/services/routemisr.service";
import { ProductGrid } from "@/app/_components/ProductCard/ProductCard";

export default async function FeaturedProducts() {
  const allProducts = await products();
  return (
    <section className="home-section">
      <div className="section-heading">
        <h2>
          Featured <em>Products</em>
        </h2>
        <Link href="/shop">
          View All Products <ArrowRight size={17} />
        </Link>
      </div>
      <ProductGrid items={allProducts} />
    </section>
  );
}
