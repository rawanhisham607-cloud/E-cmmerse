import { Truck, Shield, RotateCcw, Headset } from "lucide-react";

const features = [
  [Truck, "Free Shipping", "On orders over 500 EGP", "blue"],
  [Shield, "Secure Payment", "100% secure transactions", "mint"],
  [RotateCcw, "Easy Returns", "14-day return policy", "orange"],
  [Headset, "24/7 Support", "Dedicated support team", "purple"],
] as const;

export default function FeatureStrip() {
  return (
    <section className="feature-grid">
      {features.map(([Icon, title, subtitle, color]) => (
        <div className="feature" key={title}>
          <span className={"feature-icon " + color}>
            <Icon size={22} />
          </span>
          <div>
            <strong>{title}</strong>
            <small>{subtitle}</small>
          </div>
        </div>
      ))}
    </section>
  );
}
