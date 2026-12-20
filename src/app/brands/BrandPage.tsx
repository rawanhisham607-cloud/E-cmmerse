import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Tags } from "lucide-react";
import {
  getAllBrands as brands,
  getAllProducts as products,
} from "@/api/services/routemisr.service";
import { Banner, Empty } from "@/components/shared";
import { ProductGrid } from "@/app/_components/ProductCard/ProductCard";
export default async function BrandPage({ id }: { id?: string }) {
  const list = await brands();
  if (!id)
    return (
      <>
        <Banner
          title="Top Brands"
          subtitle="Shop from your favorite brands"
          icon={Tags}
          purple
          crumbs={[["Brands"]]}
        />
        <div className="container page-content">
          <div className="tile-grid">
            {list.map((b) => (
              <Link className="tile-card" href={"/brands/" + b._id} key={b._id}>
                {b.image && (
                  <Image src={b.image} alt="" width={90} height={65} />
                )}
                <b>{b.name}</b>
                <small>View Products →</small>
              </Link>
            ))}
          </div>
        </div>
      </>
    );
  const b = list.find((x) => x._id === id);
  if (!b) notFound();
  const items = (await products()).filter((p) => p.brand?._id === id);
  return (
    <>
      <Banner
        title={b.name}
        subtitle={"Shop " + b.name + " products"}
        icon={Tags}
        purple
        crumbs={[["Brands", "/brands"], [b.name]]}
      />
      <div className="container page-content">
        {items.length ? (
          <ProductGrid items={items} />
        ) : (
          <Empty
            title="No Products Found"
            description="Explore other brands."
          />
        )}
      </div>
    </>
  );
}
