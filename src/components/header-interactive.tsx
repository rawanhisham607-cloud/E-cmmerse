"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  ChevronDown,
  Heart,
  ShoppingCart,
  Menu,
  X,
} from "lucide-react";
import { useShopping } from "@/lib/redux/useShopping";
export function HeaderFrame({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 8);
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <header className={"header " + (scrolled ? "scrolled" : "")}>
      {children}
    </header>
  );
}
export function HeaderSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  return (
    <form
      className="header-search"
      onSubmit={(e) => {
        e.preventDefault();
        router.push("/search?q=" + encodeURIComponent(query.trim()));
      }}
    >
      <input
        aria-label="Search products"
        placeholder="Search for products, brands and more..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button aria-label="Submit search">
        <Search size={19} />
      </button>
    </form>
  );
}
export function Navigation({
  links,
  categories,
}: {
  links: [string, string][];
  categories: [string, string][];
}) {
  const path = usePathname(),
    [open, setOpen] = useState(false),
    [mobile, setMobile] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  useEffect(() => {
    setOpen(false);
    setMobile(false);
  }, [path]);
  return (
    <div className="navigation">
      <button
        className="hamburger"
        aria-label="Toggle navigation"
        aria-expanded={mobile}
        onClick={() => setMobile(!mobile)}
      >
        {mobile ? <X /> : <Menu />}
      </button>
      <nav
        className={"nav " + (mobile ? "mobile-open" : "")}
        aria-label="Main navigation"
      >
        {links.slice(0, 2).map(([n, u]) => (
          <Link
            key={u}
            href={u}
            className={path === u ? "active" : ""}
            onClick={() => setMobile(false)}
          >
            {n}
          </Link>
        ))}
        <div
          className="dropdown"
          onMouseEnter={() => {
            if (window.matchMedia("(hover:hover)").matches) setOpen(true);
          }}
          onMouseLeave={() => setOpen(false)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
          }}
        >
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className={path.startsWith("/categories") ? "active" : ""}
          >
            Categories <ChevronDown size={14} />
          </button>
          <div className="dropdown-menu" hidden={!open}>
            {categories.map(([n, u]) => (
              <Link
                key={u}
                href={u}
                onClick={() => {
                  setOpen(false);
                  setMobile(false);
                }}
              >
                {n}
              </Link>
            ))}
          </div>
        </div>
        {links.slice(2).map(([n, u]) => (
          <Link
            key={u}
            href={u}
            className={path.startsWith(u) ? "active" : ""}
            onClick={() => setMobile(false)}
          >
            {n}
          </Link>
        ))}
        <Link
          className="mobile-signin"
          href="/signin"
          onClick={() => setMobile(false)}
        >
          Sign In
        </Link>
      </nav>
    </div>
  );
}
export function HeaderBadges() {
  const cart = useShopping((s) => s.cart),
    wish = useShopping((s) => s.wish);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  return (
    <>
      <Link href="/wishlist" className="icon-link" aria-label="Wishlist">
        <Heart size={22} />
        {Object.keys(wish).length > 0 && <b>{Object.keys(wish).length}</b>}
      </Link>
      <Link href="/cart" className="icon-link" aria-label="Cart">
        <ShoppingCart size={23} />
        {count > 0 && <b>{count}</b>}
      </Link>
    </>
  );
}
