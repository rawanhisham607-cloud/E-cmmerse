import { getAllProducts } from "@/api/services/routemisr.service";
import { getPageMetadata } from "@/lib/page-metadata";
import CheckoutForm from "./CheckoutForm";

export function generateMetadata() {
  return getPageMetadata(["checkout"]);
}

export default async function CheckoutPage() {
  return <CheckoutForm products={await getAllProducts()} />;
}
