"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { money, priceOf, type Product } from "@/lib/catalog";
import { useShopping } from "@/lib/redux/useShopping";

export default function QuickView({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const add = useShopping((state) => state.add);
  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Quick view"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="close" onClick={onClose} aria-label="Close">
          <X size={19} />
        </button>
        <Image
          src={product.imageCover}
          alt={product.title}
          width={220}
          height={220}
          style={{ objectFit: "contain" }}
        />
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <strong>{money(priceOf(product))}</strong>
        <Button
          onClick={() => {
            add(product._id);
            onClose();
          }}
        >
          <ShoppingCart size={17} /> Add to Cart
        </Button>
        <Link href={"/products/" + product._id}>View product details →</Link>
      </div>
    </div>
  );
}
