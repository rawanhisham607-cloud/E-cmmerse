import { getAllProducts } from "@/api/services/routemisr.service";
import { Collections } from "@/components/collections";
import { getPageMetadata } from "@/lib/page-metadata";
export function generateMetadata() {
  return getPageMetadata(["wishlist"]);
}
export default async function Page() {
  return <Collections items={await getAllProducts()} kind="wishlist" />;
}
