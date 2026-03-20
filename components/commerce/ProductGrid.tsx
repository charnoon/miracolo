import type { ProductCard as ProductCardType } from "@/lib/shopify/queries";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: ProductCardType[];
  columns?: 2 | 3 | 4;
  /** Shop/collection: card images from `public/product-gallery/` via `ProductCard`. */
  useGalleryImage?: boolean;
}

export function ProductGrid({ products, columns = 2, useGalleryImage = false }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="py-24 text-center text-foreground-muted">
        No products found.
      </div>
    );
  }

  return (
    <div
      className="grid gap-6 md:gap-8"
      style={{
        // Tailwind doesn't support dynamic class names; use explicit grid
        gridTemplateColumns:
          columns === 2
            ? "repeat(2, 1fr)"
            : columns === 3
              ? "repeat(3, 1fr)"
              : "repeat(4, 1fr)",
      }}
    >
      {products.map((product) => (
        <div key={product.id} className="bg-background-alt">
          <ProductCard product={product} useGalleryImage={useGalleryImage} />
        </div>
      ))}
    </div>
  );
}
