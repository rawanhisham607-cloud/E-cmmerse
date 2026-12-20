"use client";
import { useState } from "react";
import { Mail, Smartphone, Apple, Play } from "lucide-react";
import { subscribe } from "@/app/actions/messages";
import { Button } from "@/components/ui/button";
export function Newsletter() {
  const [status, setStatus] = useState("");
  return (
    <section className="newsletter-grid">
      <div className="newsletter">
        <div className="eyebrow">
          <Mail size={19} /> NEWSLETTER · 50,000+ subscribers
        </div>
        <h2>
          Get the Freshest Updates <em>Delivered Free</em>
        </h2>
        <p>Weekly recipes, seasonal offers & exclusive member perks.</p>
        <div className="chips">
          <span>Fresh Picks Weekly</span>
          <span>Free Delivery Codes</span>
          <span>Members-Only Deals</span>
        </div>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const email = String(new FormData(form).get("email") || "");
            setStatus("Subscribing…");
            const result = await subscribe({ email });
            setStatus(
              result.ok
                ? "Subscribed successfully."
                : "Unable to subscribe. Please try again.",
            );
            if (result.ok) form.reset();
          }}
        >
          <input
            name="email"
            type="email"
            required
            placeholder="Enter your email address"
            aria-label="Email address"
          />
          <Button>Subscribe</Button>
        </form>
        {status && <p role="status">{status}</p>}
      </div>
      <div className="app-card">
        <Smartphone />
        <small>MOBILE APP</small>
        <h2>Shop Faster on Our App</h2>
        <p>Get app-exclusive deals & 15% off your first order.</p>
        <div className="button-row">
          <span>
            <Apple size={18} /> App Store
          </span>
          <span>
            <Play size={18} /> Google Play
          </span>
        </div>
      </div>
    </section>
  );
}
