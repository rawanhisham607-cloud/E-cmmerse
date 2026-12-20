import CategoryPage from "../../CategoryPage";
import { getPageMetadata } from "@/lib/page-metadata";
type Props = { params: Promise<{ categoryId: string; subcategoryId: string }> };
export async function generateMetadata({ params }: Props) {
  const { categoryId, subcategoryId } = await params;
  return getPageMetadata(["categories", categoryId, subcategoryId]);
}
export default async function Page({ params }: Props) {
  const { categoryId, subcategoryId } = await params;
  return <CategoryPage id={categoryId} sub={subcategoryId} />;
}
