import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllCategories as categories } from "@/api/services/routemisr.service";

export default async function HomeCategories() {
  const categoryList = await categories();
  return (
    <section className="home-section">
      <div className="section-heading">
        <h2>
          Shop By <em>Category</em>
        </h2>
        <Link href="/categories">
          View All Categories <ArrowRight size={17} />
        </Link>
      </div>
      <div className="category-grid grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6">
        {categoryList.map((category) => (
          <Link
            className="category-card"
            href={"/categories/" + category._id}
            key={category._id}
          >
            <span>
              {category.image && (
                <Image src={category.image} alt="" width={84} height={84} />
              )}
            </span>
            <strong>{category.name}</strong>
          </Link>
        ))}
      </div>
    </section>
  );
}
