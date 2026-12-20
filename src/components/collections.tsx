"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Trash2, Minus, Plus } from "lucide-react";
import { useShopping } from "@/lib/redux/useShopping";
import { type Product, money, priceOf } from "@/lib/catalog";
import { Empty, Breadcrumbs } from "./shared";
export function Collections({
  items,
  kind,
}: {
  items: Product[];
  kind: "cart" | "wishlist";
}) {
  const { cart, wish, quantity, toggle, add, ready } = useShopping();
  const [remove, setRemove] = useState<string | null>(null);
  const selected = items.filter((p) =>
    kind === "cart" ? cart[p._id] > 0 : wish[p._id],
  );
  const count = Object.values(cart).reduce((a, b) => a + b, 0),
    total = selected.reduce((a, p) => a + priceOf(p) * (cart[p._id] || 0), 0);
  if (!ready) {
    return <div className="loading">Loading…</div>;
  }
  const isCart = kind === "cart",
    Icon = isCart ? ShoppingCart : Heart;
  return (
    <div className="container page-content">
      <Breadcrumbs items={[[isCart ? "Shopping Cart" : "Wishlist"]]} />
      <div className="banner-title" style={{ marginBottom: 22 }}>
        <span
          style={{
            background: isCart ? "#e2f7e7" : "#ffe9eb",
            color: isCart ? "#16a34a" : "#dc2626",
          }}
        >
          <Icon />
        </span>
        <div>
          <h1 className="page-title">
            {isCart ? "Shopping Cart" : "My Wishlist"}
          </h1>
          <p>
            {isCart ? (
              <>
                You have <em>{count} items</em> in your cart
              </>
            ) : (
              <>
                {selected.length} item{selected.length === 1 ? "" : "s"} saved
              </>
            )}
          </p>
        </div>
      </div>
      {!selected.length ? (
        <Empty
          title={isCart ? "Your cart is empty" : "Your wishlist is empty"}
          description={
            isCart
              ? "Browse products and add something you love."
              : "Browse products and save your favorites here. Sign in to sync your wishlist across devices."
          }
        />
      ) : isCart ? (
        <div className="cart-layout">
          <div>
            {selected.map((p) => (
              <div className="cart-item" key={p._id}>
                <Image
                  src={p.imageCover}
                  alt={p.title}
                  width={88}
                  height={88}
                />
                <div className="grow">
                  <Link href={"/products/" + p._id}>
                    <b>{p.title}</b>
                  </Link>
                  <small>{p.category?.name}</small>
                  <strong style={{ color: "#16a34a" }}>
                    {money(priceOf(p))}
                  </strong>
                </div>
                <div className="quantity">
                  <button
                    aria-label="Decrease quantity"
                    disabled={cart[p._id] <= 1}
                    onClick={() => quantity(p._id, cart[p._id] - 1)}
                  >
                    <Minus size={14} />
                  </button>
                  <b>{cart[p._id]}</b>
                  <button
                    aria-label="Increase quantity"
                    disabled={cart[p._id] >= p.quantity}
                    onClick={() => quantity(p._id, cart[p._id] + 1)}
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <b>{money(priceOf(p) * cart[p._id])}</b>
                <button
                  className="danger"
                  aria-label="Remove item"
                  onClick={() => setRemove(p._id)}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
            <div className="toolbar">
              <Link className="text-link" href="/shop">
                ← Continue Shopping
              </Link>
              <button onClick={() => setRemove("*")}>Clear all items</button>
            </div>
          </div>
          <aside className="panel summary">
            <h2>Order Summary</h2>
            <div className="summary-body">
              <div>
                <span>Subtotal ({count} items)</span>
                <b>{money(total)}</b>
              </div>
              <div>
                <span>Shipping</span>
                <em>Calculated at checkout</em>
              </div>
              <hr />
              <div>
                <b>Estimated Total</b>
                <em>{money(total)}</em>
              </div>
              <Link href="/signin?callbackUrl=/checkout" className="primary">
                Login to Checkout
              </Link>
              <Link href="/checkout" className="outline checkout-review-link">
                Review checkout
              </Link>
              <p style={{ textAlign: "center" }}>
                Don’t have an account?{" "}
                <Link className="text-link" href="/signup">
                  Sign up
                </Link>
              </p>
              <small>
                ✓ Your cart items will be saved
                <br />✓ Track your orders easily
                <br />✓ Access exclusive member deals
              </small>
            </div>
          </aside>
        </div>
      ) : (
        <div className="panel">
          {selected.map((p) => (
            <div className="cart-item" key={p._id}>
              <Image src={p.imageCover} alt={p.title} width={70} height={70} />
              <div className="grow">
                <Link href={"/products/" + p._id}>
                  <b>{p.title}</b>
                </Link>
                <small>{p.category?.name}</small>
              </div>
              <b>{money(priceOf(p))}</b>
              <span className="stock">● In Stock</span>
              <button className="primary" onClick={() => add(p._id)}>
                Add to Cart
              </button>
              <button
                className="danger"
                onClick={() => setRemove(p._id)}
                aria-label="Remove from wishlist"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
          <Link href="/shop" className="text-link">
            ← Continue Shopping
          </Link>
        </div>
      )}
      {remove && (
        <div className="overlay">
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label="Confirm removal"
          >
            <h2>Remove Item?</h2>
            <p>
              {remove === "*"
                ? "Remove all items from your cart?"
                : "Remove " +
                  (items.find((p) => p._id === remove)?.title || "item") +
                  " from your " +
                  (isCart ? "cart" : "wishlist") +
                  "?"}
            </p>
            <div className="button-row">
              <button className="outline" onClick={() => setRemove(null)}>
                Cancel
              </button>
              <button
                className="danger"
                onClick={() => {
                  if (remove === "*")
                    Object.keys(cart).forEach((id) => quantity(id, 0));
                  else if (isCart) quantity(remove, 0);
                  else toggle(remove);
                  setRemove(null);
                }}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
