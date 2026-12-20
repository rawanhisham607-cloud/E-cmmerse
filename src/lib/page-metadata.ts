import type { Metadata } from "next";
import {
  getAllCategories as categories,
  getAllBrands as brands,
  getAllProducts as products,
} from "@/api/services/routemisr.service";
export const staticPages: Record<string, [string, string[]]> = {
  "privacy-policy": [
    "Privacy Policy",
    [
      "We use information you provide to fulfill orders and assist with customer support.",
      "Contact support@freshcart.com with questions about your information.",
    ],
  ],
  "terms-of-service": [
    "Terms of Service",
    [
      "FreshCart provides a marketplace for browsing and purchasing products. Product availability and prices may change.",
      "Please review your order details before completing a purchase.",
    ],
  ],
  "cookie-policy": [
    "Cookie Policy",
    [
      "FreshCart uses cookies to remember your shopping cart and saved products on this device.",
      "You can remove these cookies through your browser settings.",
    ],
  ],
  "help-center": [
    "Help Center",
    [
      "Find help with shopping, delivery, returns and account questions.",
      "For personal assistance, contact support@freshcart.com.",
    ],
  ],
  "shipping-info": [
    "Shipping Info",
    [
      "Shipping is free on orders over 500 EGP. Shipping charges are calculated at checkout.",
      "Contact our support team for delivery questions.",
    ],
  ],
  "returns-refunds": [
    "Returns & Refunds",
    [
      "You may request a return within 14 days of delivery.",
      "Contact our support team with your order details to begin a return request.",
    ],
  ],
};
export const titles: Record<string, string> = {
  shop: "All Products",
  categories: "Categories",
  brands: "Top Brands",
  search: "Search Results",
  cart: "Shopping Cart",
  wishlist: "My Wishlist",
  signin: "Sign In",
  signup: "Create Account",
  "forgot-password": "Reset Password",
  contact: "Contact Us",
  checkout: "Checkout",
  orders: "Order History",
  account: "My Account",
};
export async function getPageMetadata(slug: string[]): Promise<Metadata> {
  const [section, id] = slug;
  let title = titles[section] || staticPages[section]?.[0] || "FreshCart";
  if (id) {
    if (section === "products")
      title = (await products()).find((p) => p._id === id)?.title || "Product";
    if (section === "categories")
      title =
        (await categories()).find((c) => c._id === id)?.name || "Category";
    if (section === "brands")
      title = (await brands()).find((b) => b._id === id)?.name || "Brand";
  }
  const path = "/" + slug.map(encodeURIComponent).join("/");
  return {
    title,
    description: "Explore " + title + " at FreshCart.",
    alternates: { canonical: path },
    openGraph: {
      title,
      description: "Explore " + title + " at FreshCart.",
      url: path,
    },
    twitter: { card: "summary_large_image", title },
    robots: {
      index: ![
        "cart",
        "wishlist",
        "signin",
        "signup",
        "forgot-password",
        "search",
        "checkout",
        "orders",
        "account",
      ].includes(section),
    },
  };
}
