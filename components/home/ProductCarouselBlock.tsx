"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProductCard as ProductCardType } from "@/lib/shopify/queries";

/** Home carousel product image — `public/packshot.png`. */
const CAROUSEL_PRODUCT_IMAGE = "/packshot.png";
import { formatPrice } from "@/lib/utils/format";
import { getFlavourNotes } from "@/lib/utils/flavour-notes";

interface ProductCarouselBlockProps {
  products: ProductCardType[];
}

function getMetafield(product: ProductCardType, key: string): string | null {
  const v = product.metafields?.find((m) => m.key === key)?.value?.trim();
  return v || null;
}

type StatItem = { label: string; value: string };

function InfographicStat({ label, value }: StatItem) {
  return (
    <div className="group/stat relative overflow-hidden rounded-[4px] border border-gold/25 bg-transparent px-4 py-3 transition-colors duration-200 hover:border-gold/45">
      <div className="absolute left-0 top-0 h-full w-[3px] bg-gold/35 transition-colors group-hover/stat:bg-gold/60" aria-hidden />
      <p className="pl-2 text-[9px] font-medium uppercase tracking-[0.22em] text-gold">{label}</p>
      <p className="mt-1.5 pl-2 font-sans text-base leading-snug text-foreground md:text-[1.05rem]">{value}</p>
    </div>
  );
}

function ProfileStrip({ label, value }: StatItem) {
  return (
    <div className="relative rounded-[4px] border border-gold/20 bg-transparent px-5 py-4 md:px-6 md:py-5">
      <div className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full bg-gold md:top-5 md:bottom-5" aria-hidden />
      <p className="pl-4 text-[9px] font-medium uppercase tracking-[0.22em] text-gold">{label}</p>
      <p className="mt-2 pl-4 font-sans text-[1.05rem] leading-relaxed text-foreground md:text-lg">{value}</p>
    </div>
  );
}

export function ProductCarouselBlock({ products }: ProductCarouselBlockProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  if (!products.length) return null;

  const product = products[index];
  const flavourLine = getFlavourNotes(product);
  const aroma = getMetafield(product, "aroma_notes");
  const showAroma = Boolean(aroma && aroma.toLowerCase() !== (flavourLine ?? "").toLowerCase());

  const stats: StatItem[] = [
    { label: "Body", value: getMetafield(product, "body_strength") ?? "" },
    { label: "Format / vitola", value: getMetafield(product, "vitola") ?? "" },
    { label: "Burn time", value: getMetafield(product, "burn_time") ?? "" },
    { label: "Origin", value: getMetafield(product, "origin") ?? "" },
    { label: "Wrapper", value: getMetafield(product, "wrapper") ?? "" },
    { label: "Binder", value: getMetafield(product, "binder") ?? "" },
    { label: "Filler", value: getMetafield(product, "filler") ?? "" },
  ].filter((s) => s.value.length > 0);

  const goNext = () => {
    setDirection("next");
    setIndex((i) => (i + 1) % products.length);
  };
  const goPrev = () => {
    setDirection("prev");
    setIndex((i) => (i - 1 + products.length) % products.length);
  };

  const animationClass = direction === "next" ? "animate-carousel-next" : "animate-carousel-prev";

  return (
    <section
      id="product-carousel"
      className="relative z-10 w-full border-t border-gold/15 bg-background px-6 py-16 md:py-24"
      aria-label="Featured products"
    >
      <div className="mx-auto flex max-w-7xl items-stretch gap-4 md:gap-6 lg:gap-8">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous product"
          className="flex h-12 w-12 shrink-0 self-center rounded-[4px] border border-gold/30 text-foreground transition-colors hover:border-gold hover:text-gold md:h-14 md:w-14"
        >
          <span className="m-auto text-xl md:text-2xl">‹</span>
        </button>

        <div className="min-h-[320px] min-w-0 flex-1 overflow-hidden md:min-h-[420px]">
          <Link
            key={`${product.handle}-${index}`}
            href={`/product/${product.handle}`}
            className={`group/carousel flex flex-col gap-8 lg:flex-row lg:items-stretch lg:gap-10 xl:gap-14 ${animationClass}`}
          >
            {/* Product image — left */}
            <div className="relative w-full shrink-0 lg:w-[42%] lg:max-w-md xl:w-[40%]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-transparent md:aspect-[3/4]">
                <Image
                  src={CAROUSEL_PRODUCT_IMAGE}
                  alt={product.title}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover/carousel:scale-[1.03]"
                  sizes="(max-width: 1024px) 90vw, (max-width: 1280px) 38vw, 420px"
                  priority
                />
                <div
                  className="pointer-events-none absolute inset-0 rounded-[4px] ring-1 ring-inset ring-gold/15"
                  aria-hidden
                />
              </div>
            </div>

            {/* Infographic panel — right */}
            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <div className="space-y-6 md:space-y-8">
                <header className="flex flex-wrap items-end justify-between gap-3 border-b border-gold/20 pb-4 md:pb-5">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-gold">Flavoured series</p>
                    <h2 className="mt-1.5 font-sans text-lg uppercase tracking-[0.18em] text-foreground md:text-xl">
                      {product.title}
                    </h2>
                  </div>
                  {product.priceRange?.minVariantPrice ? (
                    <p className="font-sans text-sm font-semibold tabular-nums text-foreground md:text-base">
                      {formatPrice(
                        product.priceRange.minVariantPrice.amount,
                        product.priceRange.minVariantPrice.currencyCode
                      )}
                    </p>
                  ) : null}
                </header>

                {(flavourLine || showAroma) && (
                  <div className="space-y-4">
                    {flavourLine ? <ProfileStrip label="Flavour profile" value={flavourLine} /> : null}
                    {showAroma && aroma ? <ProfileStrip label="Aroma" value={aroma} /> : null}
                  </div>
                )}

                {stats.length > 0 ? (
                  <div>
                    <p className="mb-3 flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.28em] text-foreground-muted">
                      <span className="h-px flex-1 max-w-[2rem] bg-gold/50" aria-hidden />
                      Construction &amp; detail
                      <span className="h-px flex-1 bg-gold/25" aria-hidden />
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {stats.map((stat) => (
                        <InfographicStat key={stat.label} label={stat.label} value={stat.value} />
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-gold/15 pt-6 md:mt-10">
                <span className="inline-flex rounded-[4px] bg-gold px-8 py-3 text-xs uppercase tracking-[0.2em] text-true-black transition-colors group-hover/carousel:bg-gold-light">
                  View product
                </span>
                <span className="text-[10px] uppercase tracking-widest text-foreground-muted/70">
                  Full tasting notes on the page
                </span>
              </div>
            </div>
          </Link>
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next product"
          className="flex h-12 w-12 shrink-0 self-center rounded-[4px] border border-gold/30 text-foreground transition-colors hover:border-gold hover:text-gold md:h-14 md:w-14"
        >
          <span className="m-auto text-xl md:text-2xl">›</span>
        </button>
      </div>

      <div className="mt-10 flex justify-center gap-2">
        {products.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              setDirection(i > index ? "next" : "prev");
              setIndex(i);
            }}
            aria-label={`Go to product ${i + 1}`}
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              i === index ? "bg-gold" : "bg-gold/30 hover:bg-gold/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
