"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useShopping } from "@/lib/redux/useShopping";
import { money, priceOf, type Product } from "@/lib/catalog";
import { Breadcrumbs, Empty } from "@/components/shared";
import { Button } from "@/components/ui/button";

const shippingSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  phone: z.string().trim().min(7, "Enter a phone number").max(25),
  city: z.string().trim().min(2, "Enter your city").max(100),
  address: z.string().trim().min(5, "Enter your shipping address").max(250),
});
type Shipping = z.infer<typeof shippingSchema>;

export default function CheckoutForm({ products }: { products: Product[] }) {
  const { cart, ready } = useShopping();
  const [shipping, setShipping] = useState<Shipping | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<Shipping>();
  const items = products.filter((product) => cart[product._id] > 0);
  const total = items.reduce(
    (sum, product) => sum + priceOf(product) * cart[product._id],
    0,
  );

  function review(values: Shipping) {
    const result = shippingSchema.safeParse(values);
    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (
          field === "name" ||
          field === "phone" ||
          field === "city" ||
          field === "address"
        ) {
          setError(field, { message: issue.message });
        }
      }
      return;
    }
    setShipping(result.data);
  }

  return (
    <div className="container page-content">
      <Breadcrumbs items={[["Shopping Cart", "/cart"], ["Checkout"]]} />
      <h1 className="page-title">Checkout</h1>
      {!ready ? (
        <p>Loading cart…</p>
      ) : !items.length ? (
        <Empty
          title="Your cart is empty"
          description="Add products before reviewing checkout."
        />
      ) : (
        <div className="cart-layout checkout-layout">
          <section className="panel">
            <h2 className="checkout-heading">
              {shipping ? "Review shipping details" : "Shipping Address"}
            </h2>
            {shipping ? (
              <>
                <p>{shipping.name}</p>
                <p>
                  {shipping.address}, {shipping.city}
                </p>
                <p>{shipping.phone}</p>
                <div className="button-row">
                  <Button variant="outline" onClick={() => setShipping(null)}>
                    Edit details
                  </Button>
                  <Link className="text-link" href="/cart">
                    Back to cart
                  </Link>
                </div>
                <p className="checkout-notice">
                  Order submission and payment are currently unavailable.
                </p>
              </>
            ) : (
              <form onSubmit={handleSubmit(review)}>
                {(
                  [
                    ["name", "Full Name", "name"],
                    ["phone", "Phone Number", "tel"],
                    ["city", "City", "address-level2"],
                    ["address", "Shipping Address", "street-address"],
                  ] as const
                ).map(([key, label, autocomplete]) => (
                  <div className="field" key={key}>
                    <label>
                      {label}
                      <input
                        {...register(key)}
                        autoComplete={autocomplete}
                        type={key === "phone" ? "tel" : "text"}
                      />
                    </label>
                    {errors[key] && (
                      <small className="field-error" role="alert">
                        {errors[key]?.message}
                      </small>
                    )}
                  </div>
                ))}
                <Button>Review details</Button>
              </form>
            )}
          </section>
          <aside className="panel summary">
            <h2>Order Summary</h2>
            <div className="summary-body">
              {items.map((product) => (
                <div key={product._id}>
                  <span>
                    {product.title} × {cart[product._id]}
                  </span>
                  <b>{money(priceOf(product) * cart[product._id])}</b>
                </div>
              ))}
              <hr />
              <div>
                <b>Subtotal</b>
                <em>{money(total)}</em>
              </div>
              <small>
                Shipping will be calculated when an order can be placed.
              </small>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
