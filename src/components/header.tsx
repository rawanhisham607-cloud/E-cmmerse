import Link from "next/link";
import {
  ShoppingCart,
  Truck,
  Gift,
  Phone,
  Mail,
  UserRound,
  UserPlus,
  Headset,
} from "lucide-react";
import {
  HeaderFrame,
  HeaderSearch,
  Navigation,
  HeaderBadges,
} from "./header-interactive";
export function Header() {
  return (
    <>
      <div className="topbar">
        <div className="container top-inner">
          <div>
            <span>
              <Truck size={15} /> Free Shipping on Orders 500 EGP
            </span>
            <span>
              <Gift size={15} /> New Arrivals Daily
            </span>
          </div>
          <div>
            <a href="tel:+18001234567">
              <Phone size={14} /> +1 (800) 123-4567
            </a>
            <a href="mailto:support@freshcart.com">
              <Mail size={14} /> support@freshcart.com
            </a>
            <Link href="/signin">
              <UserRound size={14} /> Sign In
            </Link>
            <Link href="/signup">
              <UserPlus size={14} /> Sign Up
            </Link>
          </div>
        </div>
      </div>
      <HeaderFrame>
        <div className="container header-inner">
          <Link href="/" className="logo">
            <span>
              <ShoppingCart size={27} strokeWidth={2.5} />
            </span>
            FreshCart
          </Link>
          <HeaderSearch />
          <Navigation
            links={[
              ["Home", "/"],
              ["Shop", "/shop"],
              ["Brands", "/brands"],
            ]}
            categories={[
              ["All Categories", "/categories"],
              ["Electronics", "/categories/6439d2d167d9aa4ca970649f"],
              ["Women's Fashion", "/categories/6439d58a0049ad0b52b9003f"],
              ["Men's Fashion", "/categories/6439d5b90049ad0b52b90048"],
              ["Beauty & Health", "/categories/6439d30b67d9aa4ca97064b1"],
            ]}
          />
          <div className="header-actions">
            <Link href="/contact" className="support">
              <span>
                <Headset size={20} />
              </span>
              <small>
                Support<strong>24/7 Help</strong>
              </small>
            </Link>
            <HeaderBadges />
            <Link href="/signin" className="signin">
              <UserRound size={17} /> Sign In
            </Link>
          </div>
        </div>
      </HeaderFrame>
    </>
  );
}
