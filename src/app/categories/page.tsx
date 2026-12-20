import CategoryPage from "./CategoryPage";
import { getPageMetadata } from "@/lib/page-metadata";
export function generateMetadata() {
  return getPageMetadata(["categories"]);
}
export default function Page() {
  return <CategoryPage />;
}
