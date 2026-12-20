"use client";
import { useState } from "react";
import Link from "next/link";
import { Heart, Plus, Minus, ShoppingCart, Check } from "lucide-react";
import { toast } from "sonner";
import { money, priceOf, type Product } from "@/lib/catalog";
import { useShopping } from "@/lib/redux/useShopping";
export function DetailActions({ product }: { product: Product }) {
  const [qty, setQty] = useState(1),
    [added, setAdded] = useState(false);
  const add = useShopping((s) => s.add),
    wish = useShopping((s) => s.wish[product._id]),
    toggle = useShopping((s) => s.toggle);
  return (
    <div className="detail-actions">
      <label>Quantity</label>
      <div className="quantity">
        <button disabled={qty <= 1} onClick={() => setQty(qty - 1)}>
          <Minus size={15} />
        </button>
        <b>{qty}</b>
        <button
          disabled={qty >= product.quantity}
          onClick={() => setQty(qty + 1)}
        >
          <Plus size={15} />
        </button>
      </div>
      <small>{product.quantity} available</small>
      <div className="total-box">
        Total Price <strong>{money(priceOf(product) * qty)}</strong>
      </div>
      <div className="button-row">
        <button
          className="primary"
          onClick={() => {
            add(product._id, qty);
            setAdded(true);
            setTimeout(() => setAdded(false), 2000);
          }}
        >
          {added ? <Check size={17} /> : <ShoppingCart size={17} />}{" "}
          {added ? "Added to Cart" : "Add to Cart"}
        </button>
        <Link
          className="dark-button"
          href="/cart"
          onClick={() => add(product._id, qty)}
        >
          ⚡ Buy Now
        </Link>
      </div>
      <div className="button-row">
        <button
          className={"outline " + (wish ? "wished" : "")}
          onClick={() => toggle(product._id)}
        >
          <Heart size={17} fill={wish ? "currentColor" : "none"} />{" "}
          {wish ? "In Wishlist" : "Add to Wishlist"}
        </button>
        <button
          className="outline"
          onClick={() => {
            navigator.clipboard?.writeText(location.href);
            toast.success("Link copied");
          }}
        >
          Share
        </button>
      </div>
    </div>
  );
}
