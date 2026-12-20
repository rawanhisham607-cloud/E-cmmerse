import type { ProductType as Product } from "@/api/types/catalog.type";
export type {
  Category,
  Brand,
  Subcategory,
  ProductType as Product,
} from "@/api/types/catalog.type";
type Result<T> = {
  data: T;
  results?: number;
  metadata?: { numberOfPages: number; currentPage: number };
};
export async function catalog<T>(path: string): Promise<Result<T>> {
  const base = process.env.API_BASE_URL;
  if (!base) throw new Error("API_BASE_URL is required");
  const response = await fetch(base + path, {
    next: { revalidate: 600 },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error("Catalog request failed");
  return response.json() as Promise<Result<T>>;
}
export const priceOf = (p: Product) => p.priceAfterDiscount ?? p.price;
export const money = (n: number) =>
  n.toLocaleString("en-US", { maximumFractionDigits: 2 }) + " EGP";
export const siteUrl = () => process.env.SITE_URL || "http://localhost:3000";
