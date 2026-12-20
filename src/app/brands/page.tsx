import BrandPage from "./BrandPage";
import { getPageMetadata } from "@/lib/page-metadata";
export function generateMetadata() {
  return getPageMetadata(["brands"]);
}
export default function Page() {
  return <BrandPage />;
}
