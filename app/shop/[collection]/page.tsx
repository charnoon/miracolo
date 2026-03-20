import { notFound } from "next/navigation";
import { getCollection } from "@/lib/shopify/api";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { CollectionHero } from "@/components/commerce/CollectionHero";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  const data = await getCollection(collection);
  return {
    title: data ? `${data.title} — MIRACOLO` : "Collection — MIRACOLO",
    description: data?.description ?? "Explore our catalogue.",
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection: handle } = await params;
  const collection = await getCollection(handle);

  if (!collection) notFound();

  const products = collection.products?.nodes ?? [];

  return (
    <div className="min-h-screen bg-background-alt">
      <CollectionHero collection={collection} />
      <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <ProductGrid products={products} columns={2} useGalleryImage />
      </div>
    </div>
  );
}
