import type { MetadataRoute } from "next";
import {
  getAllCategories as categories,
  getAllBrands as brands,
  getAllProducts as products,
} from "@/api/services/routemisr.service";
import { siteUrl } from "@/lib/catalog";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [c, b, p] = await Promise.all([categories(), brands(), products()]);
  const paths = [
    "",
    "/shop",
    "/categories",
    "/brands",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    "/cookie-policy",
    "/help-center",
    "/shipping-info",
    "/returns-refunds",
    ...c.map((x) => "/categories/" + x._id),
    ...b.map((x) => "/brands/" + x._id),
    ...p.map((x) => "/products/" + x._id),
  ];
  return paths.map((path) => ({ url: siteUrl() + path }));
}
