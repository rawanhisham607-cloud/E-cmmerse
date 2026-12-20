import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/catalog";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/cart",
        "/wishlist",
        "/checkout",
        "/account",
        "/orders",
        "/search",
        "/signin",
        "/signup",
        "/forgot-password",
        "/api",
      ],
    },
    sitemap: siteUrl() + "/sitemap.xml",
  };
}
