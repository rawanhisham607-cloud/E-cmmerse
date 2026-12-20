import type { Metadata } from "next";
import { Exo_2 } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Toaster } from "sonner";
import { ShoppingInit } from "@/lib/redux/ShoppingInit";
import { CompareTray } from "@/app/_components/CompareTray/CompareTray";
import { siteUrl } from "@/lib/catalog";
import StoreProvider from "@/lib/redux/StoreProvider";
import "./globals.css";
const font = Exo_2({ subsets: ["latin"], display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "FreshCart | Fresh shopping, delivered",
    template: "%s | FreshCart",
  },
  description:
    "Shop quality products, favorite brands and everyday essentials at FreshCart.",
  openGraph: { siteName: "FreshCart", type: "website" },
  twitter: { card: "summary_large_image" },
};
export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={font.className}>
        <StoreProvider>
          <ShoppingInit />
          <Header />
          <main>{children}</main>
          <Footer />
          <CompareTray />
          <Toaster richColors position="bottom-right" />
        </StoreProvider>
      </body>
    </html>
  );
}
