"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/shopify/queries";
import { formatPrice } from "@/lib/utils/format";
import { getFlavourNotes } from "@/lib/utils/flavour-notes";

function truncateToWords(html: string, maxWords: number): string {
  const text = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const words = text.split(" ");
  if (words.length <= maxWords) return text;
  return words.slice(0, maxWords).join(" ") + (words.length > maxWords ? "…" : "");
}

interface ProductPurchaseProps {
  product: Product;
}

export function ProductPurchase({ product }: ProductPurchaseProps) {
  const variants = product.variants?.nodes ?? [];
  const [selectedVariantId, setSelectedVariantId] = useState(variants[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);

  const selectedVariant = variants.find((v) => v.id === selectedVariantId) ?? variants[0];
  const price = selectedVariant?.price ?? product.priceRange?.minVariantPrice;
  const flavourNotes = getFlavourNotes(product);

  // Build checkout URL for Shopify (when configured) - simplified for demo
  const checkoutUrl = selectedVariant
    ? `https://${process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ?? "store"}.myshopify.com/cart/${selectedVariant.id}:${quantity}`
    : null;

  return (
    <div>
      <span className="text-[10px] font-medium uppercase tracking-widest text-gold">
        Flavoured series
      </span>
      <h1 className="mt-0 font-sans text-lg uppercase tracking-widest text-foreground">
        {product.title}
      </h1>
      {flavourNotes && (
        <p className="mt-1 text-xs uppercase tracking-widest text-foreground-muted/60">{flavourNotes}</p>
      )}

      <div className="mt-4 rounded-[4px] bg-gold/10 p-4">
        <p className="font-bembo text-base font-normal leading-relaxed text-foreground-muted">
          {product.description
            ? truncateToWords(product.descriptionHtml ?? product.description, 100)
            : "A refined Italian tradition, crafted for those who appreciate the finer moments. Rooted in heritage and shaped by time, each detail reflects a commitment to ritual, material, and quiet excellence. An object not just to own, but to experience."}
        </p>
      </div>

      {variants.length > 1 && (
        <div className="mt-6">
          <label className="block text-[10px] uppercase tracking-widest text-foreground-muted">
            Format
          </label>
          <select
            value={selectedVariantId}
            onChange={(e) => setSelectedVariantId(e.target.value)}
            className="mt-2 w-full border border-gold/30 bg-background px-4 py-3 text-sm text-foreground transition-colors duration-200 focus:border-gold focus:outline-none hover:border-gold/50"
          >
            {variants.map((v) => (
              <option key={v.id} value={v.id}>
                {v.title} — {formatPrice(v.price.amount, v.price.currencyCode)}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="mt-6 flex items-center gap-3">
        {checkoutUrl && process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ? (
          <a
            href={checkoutUrl}
            className="flex h-12 flex-1 items-center justify-between gap-4 rounded-[4px] bg-[#d4a84a] px-4 text-xs uppercase tracking-widest text-white transition-colors hover:bg-[#bf911f]"
          >
            <span>Add to cart</span>
            {price && (
              <span className="shrink-0">{formatPrice(price.amount, price.currencyCode)}</span>
            )}
          </a>
        ) : (
          <Link
            href="/cart"
            className="flex h-12 flex-1 items-center justify-between gap-4 rounded-[4px] bg-[#d4a84a] px-4 text-xs uppercase tracking-widest text-white transition-colors hover:bg-[#bf911f]"
          >
            <span>Add to cart</span>
            {price && (
              <span className="shrink-0">{formatPrice(price.amount, price.currencyCode)}</span>
            )}
          </Link>
        )}
        <div className="flex h-12 items-center rounded-[4px] border border-gold/30">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-12 w-12 shrink-0 items-center justify-center text-xs text-foreground transition-colors hover:border-gold hover:bg-gold/5"
          >
            −
          </button>
          <span className="min-w-[2ch] px-2 text-center font-sans text-xs text-foreground">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="flex h-12 w-12 shrink-0 items-center justify-center text-xs text-foreground transition-colors hover:border-gold hover:bg-gold/5"
          >
            +
          </button>
        </div>
      </div>

      <p className="mt-4 text-[10px] uppercase tracking-widest text-foreground-muted/60">
        Ships within 5 business days.
      </p>
      <p className="mt-2 text-[10px] uppercase tracking-widest text-foreground-muted/60">
        For adults of legal smoking age only.
        <br />
        Shipping restrictions may apply.
      </p>
    </div>
  );
}
