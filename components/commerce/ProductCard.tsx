import Link from "next/link";
import {
  PRODUCT_GALLERY_PRIMARY,
  productGallerySrcForProductId,
} from "@/lib/product-gallery";
import type { ProductCard as ProductCardType } from "@/lib/shopify/queries";
import { formatPrice } from "@/lib/utils/format";
import { getFlavourNotes } from "@/lib/utils/flavour-notes";

/** @deprecated use PRODUCT_GALLERY_PRIMARY from `@/lib/product-gallery` */
export const PRODUCT_GALLERY_CARD_IMAGE = PRODUCT_GALLERY_PRIMARY;

interface ProductCardProps {
  product: ProductCardType;
  /** When true (shop + collection): `1.png` + `aspect-[4/5]`; otherwise stable `1.png`–`5.png` by product id + `4/7`. */
  useGalleryImage?: boolean;
}

export function ProductCard({ product, useGalleryImage = false }: ProductCardProps) {
  const notes = getFlavourNotes(product);
  const price = product.priceRange?.minVariantPrice;

  const imageSrc = useGalleryImage
    ? PRODUCT_GALLERY_PRIMARY
    : productGallerySrcForProductId(product.id);
  const imageAlt = product.title ?? "Product";

  return (
    <article className="group/card flex flex-col bg-background-alt">
      <Link href={`/product/${product.handle}`} className="block">
        <div
          className={`relative w-full overflow-hidden rounded-[4px] bg-background-alt ${useGalleryImage ? "aspect-[4/5]" : "aspect-[4/7]"}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover/card:scale-[1.02]"
          />
          <p className="absolute left-5 top-5 text-[10px] font-medium uppercase tracking-widest text-gold">
            Flavoured series
          </p>
        </div>
      </Link>

      <div className="group/cta flex flex-1 flex-col gap-4 p-8 md:p-9">
        <div>
          <h3 className="font-sans text-sm uppercase tracking-widest text-foreground">
            {product.title}
          </h3>
          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            {notes ? (
              <p className="min-w-0 flex-1 text-[10px] uppercase leading-relaxed tracking-widest text-foreground-muted">
                {notes}
              </p>
            ) : (
              <span className="min-w-0 flex-1" aria-hidden />
            )}
            <p className="shrink-0 text-[10px] font-medium uppercase tracking-widest text-foreground-muted/60">
              FIVE CIGARS
            </p>
          </div>
          <div className="-mx-[8px] mt-2 h-px w-[calc(100%+16px)]">
            <span className="block h-full w-0 bg-gold transition-all duration-300 ease-out group-hover/card:w-full" />
          </div>
        </div>

        <Link
          href={`/product/${product.handle}`}
          className="group/btn flex -mx-[8px] w-[calc(100%+16px)] items-center justify-between gap-4 rounded-[4px] bg-[#d4a84a] py-3 pl-[8px] pr-[8px] text-xs uppercase tracking-widest text-white transition-colors hover:bg-[#bf911f]"
        >
          <span className="ml-[2px]">Add to cart</span>
          {price && (
            <span className="shrink-0">{formatPrice(price.amount, price.currencyCode)}</span>
          )}
        </Link>
      </div>
    </article>
  );
}
