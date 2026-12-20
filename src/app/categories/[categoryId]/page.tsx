import CategoryPage from "../CategoryPage";
import { getPageMetadata } from "@/lib/page-metadata";
type Props = { params: Promise<{ categoryId: string }> };
export async function generateMetadata({ params }: Props) {
  const { categoryId } = await params;
  return getPageMetadata(["categories", categoryId]);
}
export default async function Page({ params }: Props) {
  const { categoryId } = await params;
  return <CategoryPage id={categoryId} />;
}
