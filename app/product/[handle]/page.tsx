import { notFound } from "next/navigation";
import { getProduct, getProductRecommendations } from "@/lib/shopify/api";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { ProductGallery } from "@/components/commerce/ProductGallery";
import { ProductPurchase } from "@/components/commerce/ProductPurchase";
import { ProductAccordion } from "@/components/commerce/ProductAccordion";

function getMetafield(
  metafields: Array<{ key: string; value: string }> | undefined,
  key: string
): string | null {
  return metafields?.find((m) => m.key === key)?.value ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = await getProduct(handle);
  return {
    title: product ? `${product.title} — MIRACOLO` : "Product — MIRACOLO",
    description:
      product?.metafields?.find((m) => m.key === "short_descriptor")?.value ??
      product?.description ??
      "Luxury cigar from MIRACOLO",
    openGraph: product
      ? { images: [{ url: "/product-gallery/1.png", alt: product.title }] }
      : undefined,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) notFound();

  const recommendations = await getProductRecommendations(product.id);

  const accordionItems = [
    { key: "aroma_notes", label: "Aroma & tasting notes" },
    { key: "body_strength", label: "Body / strength" },
    { key: "vitola", label: "Format / vitola" },
    { key: "origin", label: "Origin" },
    { key: "wrapper", label: "Wrapper" },
    { key: "binder", label: "Binder" },
    { key: "filler", label: "Filler" },
    { key: "burn_time", label: "Burn time" },
    { key: "ritual_notes", label: "Ritual / serving" },
    { key: "storage_advice", label: "Storage" },
  ].filter(({ key }) => getMetafield(product.metafields, key));

  const productInfoContainerClass =
    "rounded-[4px] border border-gold/25 bg-background-alt p-6 md:p-8 lg:p-10";

  return (
    <div className="-mt-24 min-h-screen w-full bg-background-alt pt-24 md:-mt-32 md:pt-32 lg:-mt-36 lg:pt-36">
      {/* Image left (7/12), product info right (5/12) — aligned with nav */}
      <div className="mx-auto flex max-w-7xl flex-col border-b border-gold/30 px-6 pt-0 lg:flex-row lg:px-8">
        {/* Gallery — 7/12 on desktop, 4px below nav when sticky */}
        <div className="w-full shrink-0 lg:w-7/12 lg:sticky lg:top-[calc(6rem+4px)] md:top-[calc(8rem+4px)] lg:top-[calc(9rem+4px)]">
          <ProductGallery alt={product.title ?? "Product"} />
        </div>

        {/* Product info — 5/12 on desktop; first box ~20px above first-viewport bottom */}
        <div className="flex w-full flex-col gap-6 px-0 pt-8 pb-10 sm:px-4 lg:min-h-[calc(100svh-9rem)] lg:w-5/12 lg:flex-col lg:gap-7 lg:px-6 lg:pb-5 lg:pt-8">
          <div
            className="hidden min-h-0 min-w-0 shrink-0 basis-0 lg:block lg:flex-1"
            aria-hidden
          />
          <div className={productInfoContainerClass}>
            <ProductPurchase product={product} />
          </div>

          {accordionItems.length > 0 ? (
            <div className={productInfoContainerClass}>
              <ProductAccordion
                items={accordionItems.map(({ key, label }) => ({
                  key,
                  label,
                  content: getMetafield(product.metafields, key),
                }))}
              />
            </div>
          ) : null}
        </div>
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Related products */}
        {recommendations.length > 0 && (
          <div className="border-t border-gold/30 px-6 py-16 lg:px-8">
            <h2 className="mb-8 font-sans text-sm uppercase tracking-widest text-foreground">
              You may also like
            </h2>
            <ProductGrid products={recommendations} columns={4} />
          </div>
        )}
      </div>
    </div>
  );
}
