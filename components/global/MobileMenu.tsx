"use client";

import Link from "next/link";
import { navLinks } from "@/content/navigation";
import type { ProductCard } from "@/lib/shopify/queries";
import { getFlavourNotes } from "@/lib/utils/flavour-notes";
import { useEffect } from "react";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  shopMegaNavProducts?: ProductCard[];
}

export function MobileMenu({ open, onClose, shopMegaNavProducts = [] }: MobileMenuProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-background md:hidden"
      aria-modal="true"
      role="dialog"
    >
      <div className="flex h-full flex-col justify-between px-8 py-12">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-8 top-8 text-foreground"
          aria-label="Close menu"
        >
          <span className="block h-px w-6 rotate-45 bg-foreground" />
          <span className="mt-[-1px] block h-px w-6 -rotate-45 bg-foreground" />
        </button>
        <nav className="flex flex-col gap-8 pt-16">
          {navLinks.map((link) =>
            link.href === "/shop" && shopMegaNavProducts.length > 0 ? (
              <div key={link.href} className="flex flex-col gap-4">
                <Link
                  href="/shop"
                  onClick={onClose}
                  className="font-sans text-xl uppercase tracking-[0.15em] text-foreground transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
                <ul className="flex flex-col gap-3 border-l border-gold/30 pl-4">
                  {shopMegaNavProducts.map((product) => {
                    const notes = getFlavourNotes(product);
                    return (
                      <li key={product.id}>
                        <Link
                          href={`/product/${product.handle}`}
                          onClick={onClose}
                          className="block transition-colors hover:text-gold"
                        >
                          <span className="block text-sm uppercase tracking-[0.12em] text-foreground-muted">
                            {product.title}
                          </span>
                          {notes ? (
                            <span className="mt-1 block text-xs uppercase leading-snug tracking-[0.1em] text-foreground-muted/75">
                              {notes}
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="font-sans text-xl uppercase tracking-[0.15em] text-foreground transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>
        <div className="flex gap-6">
          <Link
            href="/cart"
            onClick={onClose}
            className="text-xs uppercase tracking-widest text-foreground-muted transition-colors hover:text-gold"
          >
            Cart
          </Link>
        </div>
      </div>
    </div>
  );
}
