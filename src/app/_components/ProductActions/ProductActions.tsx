"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Eye, Heart, RefreshCw } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { useShopping } from "@/lib/redux/useShopping";
import AddButton from "../AddButton/AddButton";

const QuickView = dynamic(() => import("../QuickView/QuickView"), {
  ssr: false,
});

export default function ProductActions({ product }: { product: Product }) {
  const wished = useShopping((state) => state.wish[product._id]);
  const toggle = useShopping((state) => state.toggle);
  const compared = useShopping((state) =>
    state.compare.some((item) => item._id === product._id),
  );
  const toggleCompare = useShopping((state) => state.toggleCompare);
  const [quickView, setQuickView] = useState(false);
  return (
    <>
      <div className="card-actions">
        <button
          className={wished ? "wished" : ""}
          aria-label="Toggle wishlist"
          onClick={() => toggle(product._id)}
        >
          <Heart size={17} fill={wished ? "currentColor" : "none"} />
        </button>
        <button
          aria-label="Compare product"
          className={compared ? "selected" : ""}
          onClick={() => toggleCompare(product)}
        >
          <RefreshCw size={16} />
        </button>
        <button aria-label="Quick view" onClick={() => setQuickView(true)}>
          <Eye size={17} />
        </button>
      </div>
      <AddButton productId={product._id} />
      {quickView && (
        <QuickView product={product} onClose={() => setQuickView(false)} />
      )}
    </>
  );
}
