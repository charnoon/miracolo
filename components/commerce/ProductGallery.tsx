import { PRODUCT_GALLERY_IMAGES } from "@/lib/product-gallery";

interface ProductGalleryProps {
  alt: string;
}

/**
 * PDP gallery — main `1.png` + thumbs `2.png` … `5.png` in `public/product-gallery/`.
 * Native `<img>` avoids Next image optimizer caching issues.
 */
export function ProductGallery({ alt }: ProductGalleryProps) {
  const mainSrc = PRODUCT_GALLERY_IMAGES[0]!;
  const thumbSrcs = PRODUCT_GALLERY_IMAGES.slice(1);

  return (
    <div className="m-1 flex flex-col gap-1">
      <div className="relative aspect-square w-full overflow-hidden rounded-[4px] bg-background-alt">
        <img
          src={mainSrc}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover"
          width={2000}
          height={2000}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </div>

      <div className="grid grid-cols-2 gap-1">
        {thumbSrcs.map((src, i) => (
          <div
            key={src}
            className="relative aspect-square w-full overflow-hidden rounded-[4px] bg-background-alt"
          >
            <img
              src={src}
              alt={`${alt} — image ${i + 2}`}
              className="absolute inset-0 h-full w-full object-cover"
              width={2000}
              height={2000}
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
