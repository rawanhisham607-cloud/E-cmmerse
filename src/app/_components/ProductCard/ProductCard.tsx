import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { type Product, money, priceOf } from "@/lib/catalog";
import ProductActions from "../ProductActions/ProductActions";

export function Stars({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="rating">
      <span aria-label={rating + " out of 5 stars"}>
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            size={14}
            fill={index < Math.round(rating) ? "currentColor" : "none"}
          />
        ))}
      </span>
      <small>
        {rating.toFixed(1)} ({count})
      </small>
    </div>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const discount =
    product.priceAfterDiscount && product.priceAfterDiscount < product.price
      ? Math.round((1 - product.priceAfterDiscount / product.price) * 100)
      : 0;
  return (
    <article className="product-card">
      <div className="product-image">
        <Link href={"/products/" + product._id}>
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 45vw, (max-width: 1000px) 30vw, 19vw"
          />
        </Link>
        {discount > 0 && <b className="discount">-{discount}%</b>}
      </div>
      <div className="product-body">
        <small className="category-label">{product.category?.name}</small>
        <Link className="product-title" href={"/products/" + product._id}>
          {product.title}
        </Link>
        <Stars
          rating={product.ratingsAverage || 0}
          count={product.ratingsQuantity || 0}
        />
        <div className="price-row">
          <div>
            <strong className={discount ? "sale" : ""}>
              {money(priceOf(product))}
            </strong>
            {discount > 0 && <del>{money(product.price)}</del>}
          </div>
          <ProductActions product={product} />
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="product-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {items.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
