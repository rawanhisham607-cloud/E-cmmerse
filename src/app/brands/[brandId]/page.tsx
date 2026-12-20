import BrandPage from "../BrandPage";
import { getPageMetadata } from "@/lib/page-metadata";
type Props = { params: Promise<{ brandId: string }> };
export async function generateMetadata({ params }: Props) {
  const { brandId } = await params;
  return getPageMetadata(["brands", brandId]);
}
export default async function Page({ params }: Props) {
  const { brandId } = await params;
  return <BrandPage id={brandId} />;
}
