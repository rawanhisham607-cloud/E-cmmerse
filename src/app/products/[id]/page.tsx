import { notFound } from "next/navigation";
import { Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { getAllProducts as products } from "@/api/services/routemisr.service";
import { money, priceOf, siteUrl } from "@/lib/catalog";
import { Breadcrumbs } from "@/components/shared";
import { ProductGrid, Stars } from "@/app/_components/ProductCard/ProductCard";
import { Gallery } from "@/components/gallery";
import { DetailActions } from "@/app/_components/DetailActions/DetailActions";
import { JsonLd, CrumbSchema } from "@/components/json-ld";
import { getPageMetadata } from "@/lib/page-metadata";
import ProductTabs from "@/app/_components/ProductTabs/ProductTabs";
type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return getPageMetadata(["products", id]);
}
export default async function ProductPage({ params }: Props) {
  const { id } = await params;

  const all = await products(),
    p = all.find((x) => x._id === id);
  if (!p) notFound();
  const crumbs: [string, string?][] = [
    [
      p.category?.name || "Shop",
      p.category ? "/categories/" + p.category._id : "/shop",
    ],
    ...(p.subcategory?.[0]
      ? [
          [
            p.subcategory[0].name,
            "/categories/" + p.category?._id + "/" + p.subcategory[0]._id,
          ] as [string, string],
        ]
      : []),
    [p.title],
  ];
  const imgs = [p.imageCover, ...(p.images || [])].filter(
    (x, i, a) => a.indexOf(x) === i,
  );
  return (
    <div className="container page-content">
      <Breadcrumbs items={crumbs} />
      <CrumbSchema items={crumbs} />
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.title,
          description: p.description,
          image: imgs.map((x) => (x.startsWith("/") ? siteUrl() + x : x)),
          brand: { "@type": "Brand", name: p.brand?.name },
          offers: {
            "@type": "Offer",
            price: priceOf(p),
            priceCurrency: "EGP",
            availability:
              "https://schema.org/" + (p.quantity ? "InStock" : "OutOfStock"),
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: p.ratingsAverage,
            reviewCount: p.ratingsQuantity,
          },
        }}
      />
      <div className="detail-grid">
        <Gallery images={imgs} title={p.title} />
        <div className="detail-info">
          <h1>{p.title}</h1>
          <Stars
            rating={p.ratingsAverage || 0}
            count={p.ratingsQuantity || 0}
          />
          <div className="detail-price">
            {money(priceOf(p))}{" "}
            {p.priceAfterDiscount && <del>{money(p.price)}</del>}
          </div>
          <span className="stock">
            ● {p.quantity ? "In Stock" : "Out of Stock"}
          </span>
          <p>{p.description}</p>
          <DetailActions product={p} />
        </div>
      </div>
      <div className="benefit-grid" style={{ marginTop: 25 }}>
        {[
          [Truck, "Free Delivery", "Orders over 500 EGP"],
          [RotateCcw, "30 Days Return", "Money back"],
          [ShieldCheck, "Secure Payment", "100% Protected"],
        ].map(([I, n, s]) => {
          const Icon = I as typeof Truck;
          return (
            <div className="benefit" key={String(n)}>
              <span>
                <Icon />
              </span>
              <div>
                <strong>{String(n)}</strong>
                <small>{String(s)}</small>
              </div>
            </div>
          );
        })}
      </div>
      <ProductTabs
        panels={[
          { label: "Description", content: <p>{p.description}</p> },
          {
            label: "Details",
            content: (
              <dl className="product-details-list">
                <div>
                  <dt>Category</dt>
                  <dd>{p.category?.name || "Not specified"}</dd>
                </div>
                <div>
                  <dt>Brand</dt>
                  <dd>{p.brand?.name || "Not specified"}</dd>
                </div>
                <div>
                  <dt>Available</dt>
                  <dd>{p.quantity} units</dd>
                </div>
              </dl>
            ),
          },
          {
            label: "Reviews",
            content: (
              <div>
                <Stars
                  rating={p.ratingsAverage || 0}
                  count={p.ratingsQuantity || 0}
                />
                <p>
                  {p.ratingsQuantity
                    ? p.ratingsQuantity + " customer ratings"
                    : "No ratings yet."}
                </p>
              </div>
            ),
          },
        ]}
      />
      <section className="home-section">
        <div className="section-heading">
          <h2>
            Related <em>Products</em>
          </h2>
        </div>
        <ProductGrid
          items={all
            .filter((x) => x._id !== id && x.category?._id === p.category?._id)
            .slice(0, 5)}
        />
      </section>
    </div>
  );
}
