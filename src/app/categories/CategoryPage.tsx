import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Folder } from "lucide-react";
import {
  getAllCategories as categories,
  getAllProducts as products,
  getSubcategories as subcategories,
} from "@/api/services/routemisr.service";
import { Banner, Empty } from "@/components/shared";
import { ProductGrid } from "@/app/_components/ProductCard/ProductCard";
export default async function CategoryPage({
  id,
  sub,
}: {
  id?: string;
  sub?: string;
}) {
  const cats = await categories();
  if (!id)
    return (
      <>
        <Banner
          title="Categories"
          subtitle="Choose a subcategory to browse products"
          icon={Folder}
          crumbs={[["Categories"]]}
        />
        <div className="container page-content">
          <div className="category-grid">
            {cats.map((c) => (
              <Link
                className="category-card"
                href={"/categories/" + c._id}
                key={c._id}
              >
                <span>
                  {c.image && (
                    <Image src={c.image} alt="" width={84} height={84} />
                  )}
                </span>
                <strong>{c.name}</strong>
              </Link>
            ))}
          </div>
        </div>
      </>
    );
  const cat = cats.find((c) => c._id === id);
  if (!cat) notFound();
  const subs = await subcategories(id);
  if (!sub)
    return (
      <>
        <Banner
          title={cat.name}
          subtitle="Choose a subcategory to browse products"
          icon={Folder}
          crumbs={[["Categories", "/categories"], [cat.name]]}
        />
        <div className="container page-content">
          <Link className="text-link" href="/categories">
            ← Back to Categories
          </Link>
          <div className="sub-grid" style={{ marginTop: 18 }}>
            {subs.map((s) => (
              <Link
                key={s._id}
                className="tile-card"
                href={"/categories/" + id + "/" + s._id}
              >
                <Folder size={26} />
                <b>{s.name}</b>
                <small>Browse Products →</small>
              </Link>
            ))}
          </div>
          {!subs.length && (
            <ProductGrid
              items={(await products()).filter((p) => p.category?._id === id)}
            />
          )}
        </div>
      </>
    );
  const s = subs.find((x) => x._id === sub);
  if (!s) notFound();
  const list = (await products()).filter((p) =>
    p.subcategory?.some((x) => x._id === sub),
  );
  return (
    <>
      <Banner
        title={s.name}
        subtitle={"Browse " + s.name + " products"}
        icon={Folder}
        crumbs={[
          ["Categories", "/categories"],
          [cat.name, "/categories/" + id],
          [s.name],
        ]}
      />
      <div className="container page-content">
        <p>
          Active Filters{" "}
          <Link className="text-link" href="/shop">
            {s.name} × · Clear all
          </Link>
        </p>
        <p>Showing {list.length} products</p>
        {list.length ? (
          <ProductGrid items={list} />
        ) : (
          <Empty
            title="No Products Found"
            description="Explore another category."
          />
        )}
      </div>
    </>
  );
}
