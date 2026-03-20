import { getProducts } from "@/lib/shopify/api";
import { ProductGrid } from "@/components/commerce/ProductGrid";

export const metadata = {
  title: "Shop — MIRACOLO",
  description: "Explore our catalogue of luxury cigars.",
};

export default async function ShopPage() {
  const productsData = await getProducts(50);
  const products =
    productsData?.products?.nodes ??
    (Array.isArray(productsData) ? productsData : []);

  return (
    <div className="-mt-24 min-h-screen w-full bg-background-alt pt-24 md:-mt-32 md:pt-32 lg:-mt-36 lg:pt-36">
      <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <ProductGrid products={products} columns={2} useGalleryImage />
      </div>
    </div>
  );
}
