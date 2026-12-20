import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PromoBanners() {
  return (
    <section className="promos">
      <div className="promo green-promo">
        <small>🎯 Deal of the Day</small>
        <h2>Fresh Organic Fruits</h2>
        <p>Get up to 40% off on selected organic fruits</p>
        <strong>40% OFF</strong>
        <span>Use code: ORGANIC40</span>
        <Link href="/shop?deal=1">
          Shop Now <ArrowRight size={15} />
        </Link>
      </div>
      <div className="promo pink-promo">
        <small>✨ New Arrivals</small>
        <h2>Exotic Vegetables</h2>
        <p>Discover our latest collection of premium vegetables</p>
        <strong>25% OFF</strong>
        <span>Use code: FRESH25</span>
        <Link href="/shop">
          Explore Now <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
