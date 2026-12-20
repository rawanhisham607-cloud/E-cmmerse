import { Suspense } from "react";
import Slider from "./_components/Slider/Slider";
import HeroImage from "./_components/Slider/HeroImage";
import FeatureStrip from "./_components/FeatureStrip/FeatureStrip";
import HomeCategories from "./_components/HomeCategories/HomeCategories";
import PromoBanners from "./_components/PromoBanners/PromoBanners";
import FeaturedProducts from "./_components/FeaturedProducts/FeaturedProducts";
import { Newsletter } from "./_components/Newsletter/Newsletter";

export const revalidate = 600;

export default function HomePage() {
  return (
    <>
      <Slider>
        <HeroImage />
      </Slider>
      <div className="container home-content">
        <FeatureStrip />
        <Suspense fallback={<CategorySkeleton />}>
          <HomeCategories />
        </Suspense>
        <PromoBanners />
        <Suspense fallback={<ProductSkeleton />}>
          <FeaturedProducts />
        </Suspense>
        <Newsletter />
      </div>
    </>
  );
}

function CategorySkeleton() {
  return (
    <section className="home-section" aria-label="Loading categories">
      <div className="category-grid">
        {Array.from({ length: 6 }, (_, index) => (
          <div className="skeleton" key={index} />
        ))}
      </div>
    </section>
  );
}

function ProductSkeleton() {
  return (
    <section className="home-section" aria-label="Loading products">
      <div className="product-grid">
        {Array.from({ length: 10 }, (_, index) => (
          <div className="skeleton" key={index} />
        ))}
      </div>
    </section>
  );
}
