import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/global/Header";
import { Footer } from "@/components/global/Footer";
import { AgeGate } from "@/components/global/AgeGate";
import { getProducts } from "@/lib/shopify/api";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "MIRACOLO — Luxury Cigars",
  description:
    "Crafted with intention. A luxury cigar house rooted in Italian tradition, literary sensibility, and quiet ritual.",
  openGraph: {
    title: "MIRACOLO — Luxury Cigars",
    description:
      "Crafted with intention. A luxury cigar house rooted in Italian tradition.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { products } = await getProducts(5);
  const shopMegaNavProducts = products?.nodes?.slice(0, 5) ?? [];

  return (
    <html lang="en" className="h-full font-sans antialiased">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/vsl8trm.css" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <AgeGate>
          <Header shopMegaNavProducts={shopMegaNavProducts} />
          <main className="flex-1">{children}</main>
          <Footer />
        </AgeGate>
      </body>
    </html>
  );
}
