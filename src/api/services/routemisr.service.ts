import "server-only";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import {
  catalog,
  type Product,
  type Category,
  type Brand,
  type Subcategory,
} from "@/lib/catalog";
type Snapshot<T> = { data: T[] };
function snapshot<T>(name: string): T[] {
  return (
    JSON.parse(
      readFileSync(
        path.join(process.cwd(), "public", name + ".json"),
        "utf8",
      ).replace(/^\uFEFF/, ""),
    ) as Snapshot<T>
  ).data;
}
function local(url?: string) {
  if (!url) return url;
  const name = url.split("/").pop();
  return name && existsSync(path.join(process.cwd(), "public", "assets", name))
    ? "/assets/" + name
    : url;
}
function product(p: Product): Product {
  return {
    ...p,
    imageCover: local(p.imageCover) || p.imageCover,
    images: p.images?.map((i) => local(i) || i),
  };
}
export async function getAllCategories(): Promise<Category[]> {
  let data: Category[];
  try {
    data = (await catalog<Category[]>("/categories")).data;
  } catch {
    data = snapshot<Category>("categories");
  }
  return data.map((c) => ({ ...c, image: local(c.image) }));
}
export async function getAllBrands(): Promise<Brand[]> {
  let data: Brand[];
  try {
    const first = await catalog<Brand[]>("/brands?limit=50");
    data = first.data;
    for (let i = 2; i <= (first.metadata?.numberOfPages || 1); i++)
      data.push(...(await catalog<Brand[]>("/brands?limit=50&page=" + i)).data);
  } catch {
    data = [...snapshot<Brand>("brands"), ...snapshot<Brand>("brands-2")];
  }
  return data.map((b) => ({ ...b, image: local(b.image) }));
}
export async function getAllProducts(): Promise<Product[]> {
  let data: Product[];
  try {
    const first = await catalog<Product[]>("/products?limit=50");
    data = first.data;
    const pages = first.metadata?.numberOfPages || 1;
    const rest = await Promise.all(
      Array.from({ length: Math.max(0, pages - 1) }, (_, i) =>
        catalog<Product[]>("/products?limit=50&page=" + (i + 2)),
      ),
    );
    data.push(...rest.flatMap((r) => r.data));
  } catch {
    data = [
      ...snapshot<Product>("products"),
      ...snapshot<Product>("products-2"),
    ];
  }
  return data.map(product);
}
export async function getSubcategories(id: string): Promise<Subcategory[]> {
  let data: Subcategory[];
  try {
    data = (
      await catalog<Subcategory[]>(
        "/categories/" + encodeURIComponent(id) + "/subcategories",
      )
    ).data;
  } catch {
    data = snapshot<Subcategory>("all-subcategories").filter(
      (s) => s.category === id,
    );
  }
  return data;
}
