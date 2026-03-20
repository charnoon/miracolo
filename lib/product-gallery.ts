/** Paths under `public/product-gallery/` (served from `/product-gallery/…`). */
export const PRODUCT_GALLERY_COUNT = 5;

export const PRODUCT_GALLERY_IMAGES: readonly string[] = Array.from(
  { length: PRODUCT_GALLERY_COUNT },
  (_, i) => `/product-gallery/${i + 1}.png`
);

export const PRODUCT_GALLERY_PRIMARY = PRODUCT_GALLERY_IMAGES[0]!;

/** Mega nav / lists: cycle 1.png … 5.png by row index. */
export function productGallerySrcAtListIndex(index: number): string {
  const i = ((index % PRODUCT_GALLERY_COUNT) + PRODUCT_GALLERY_COUNT) % PRODUCT_GALLERY_COUNT;
  return PRODUCT_GALLERY_IMAGES[i]!;
}

/** Cards / carousel: stable 1–5 per product id (e.g. Shopify GID). */
export function productGallerySrcForProductId(id: string): string {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = Math.imul(31, h) + id.charCodeAt(i);
  }
  const idx = Math.abs(h) % PRODUCT_GALLERY_COUNT;
  return PRODUCT_GALLERY_IMAGES[idx]!;
}
