import Link from "next/link";
import {
  Truck,
  ShieldCheck,
  RotateCcw,
  Headset,
  ShoppingCart,
  Phone,
  Mail,
  MessageCircle,
  Camera,
  Briefcase,
} from "lucide-react";
const groups = [
  [
    "Shop",
    ["All Products", "/shop"],
    ["Categories", "/categories"],
    ["Brands", "/brands"],
    ["Electronics", "/categories/6439d2d167d9aa4ca970649f"],
    ["Men’s Fashion", "/categories/6439d5b90049ad0b52b90048"],
    ["Women’s Fashion", "/categories/6439d58a0049ad0b52b9003f"],
  ],
  [
    "Account",
    ["My Account", "/account"],
    ["Order History", "/orders"],
    ["Wishlist", "/wishlist"],
    ["Shopping Cart", "/cart"],
    ["Sign In", "/signin"],
    ["Create Account", "/signup"],
  ],
  [
    "Support",
    ["Contact Us", "/contact"],
    ["Help Center", "/help-center"],
    ["Shipping Info", "/shipping-info"],
    ["Returns & Refunds", "/returns-refunds"],
    ["Track Order", "/orders"],
  ],
  [
    "Legal",
    ["Privacy Policy", "/privacy-policy"],
    ["Terms of Service", "/terms-of-service"],
    ["Cookie Policy", "/cookie-policy"],
  ],
] as const;
export function Footer() {
  return (
    <>
      <div className="benefit-strip">
        <div className="container benefit-grid">
          {[
            [Truck, "Free Shipping", "On orders over 500 EGP"],
            [RotateCcw, "Easy Returns", "14-day return policy"],
            [ShieldCheck, "Secure Payment", "100% secure checkout"],
            [Headset, "24/7 Support", "Contact us anytime"],
          ].map(([Icon, title, sub]) => {
            const I = Icon as typeof Truck;
            return (
              <div className="benefit" key={String(title)}>
                <span>
                  <I size={21} />
                </span>
                <div>
                  <strong>{String(title)}</strong>
                  <small>{String(sub)}</small>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <footer>
        <div className="container footer-grid">
          <div className="footer-about">
            <Link href="/" className="footer-logo">
              <ShoppingCart size={23} /> FreshCart
            </Link>
            <p>
              FreshCart is your one-stop destination for quality products. From
              fashion to electronics, we bring you the best brands at
              competitive prices with a seamless shopping experience.
            </p>
            <a href="tel:+18001234567">
              <Phone size={16} /> +1 (800) 123-4567
            </a>
            <a href="mailto:support@freshcart.com">
              <Mail size={16} /> support@freshcart.com
            </a>
          </div>
          {groups.map(([title, ...links]) => (
            <div key={title}>
              <h3>{title}</h3>
              {links.map(([n, u]) => (
                <Link key={n} href={u}>
                  {n}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="container footer-bottom">
          <span>© 2026 FreshCart. All rights reserved.</span>
          <div>
            <MessageCircle size={17} />
            <Camera size={17} />
            <Briefcase size={17} />
          </div>
        </div>
      </footer>
    </>
  );
}
