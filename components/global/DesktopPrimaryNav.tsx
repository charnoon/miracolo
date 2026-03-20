"use client";

import Image from "next/image";
import Link from "next/link";
import type { FocusEvent } from "react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { navLinks } from "@/content/navigation";
import type { ProductCard } from "@/lib/shopify/queries";
import { productGallerySrcAtListIndex } from "@/lib/product-gallery";
import { getFlavourNotes } from "@/lib/utils/flavour-notes";

const CLOSE_DELAY_MS = 200;

/** Primary nav: fixed 12px cap height — same when bar or on card (only color changes) */
const NAV_LINK_SIZE = "text-[12px] leading-none uppercase tracking-widest";

/** Hover: subtle gold tint behind label (4px radius) */
const NAV_LINK_HOVER =
  "inline-flex items-center rounded-[4px] px-3 py-2 transition-[background-color,color,border-color] duration-300 ease-in-out hover:bg-gold/12 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/35 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

/** Card extends past in-flow nav; tighter on the right so it doesn’t sprawl */
const CARD_PAD_LEFT = 20;
const CARD_PAD_RIGHT = 2;
const CARD_PAD_Y = 20;
/** Narrows the shared shell from the right (same value on backdrop + flyout). */
const CARD_TRIM_RIGHT = 40;

const cardShellStyle = (heightPx: number) =>
  ({
    top: -CARD_PAD_Y,
    left: -CARD_PAD_LEFT,
    width: `calc(100% + ${CARD_PAD_LEFT + CARD_PAD_RIGHT}px - ${CARD_TRIM_RIGHT}px)`,
    maxWidth: `calc(28rem + ${CARD_PAD_LEFT + CARD_PAD_RIGHT}px - ${CARD_TRIM_RIGHT}px)`,
    height: heightPx,
  }) as const;

const flyoutShellStyle = {
  left: -CARD_PAD_LEFT,
  width: `calc(100% + ${CARD_PAD_LEFT + CARD_PAD_RIGHT}px - ${CARD_TRIM_RIGHT}px)`,
  maxWidth: `calc(28rem + ${CARD_PAD_LEFT + CARD_PAD_RIGHT}px - ${CARD_TRIM_RIGHT}px)`,
} as const;

interface DesktopPrimaryNavProps {
  products: ProductCard[];
  textClass: string;
  onShopFlyoutChange?: (open: boolean) => void;
  /** Hero / transparent header — lighter pill so it reads on dark imagery */
  isHeaderDark?: boolean;
  /** After scroll (or off home): wrap Shop · Journal · Craft in a persistent capsule */
  showNavPill?: boolean;
  /** Show compact mark to the left of the nav pill (out of document flow — nav links do not move) */
  scrolled?: boolean;
}

export function DesktopPrimaryNav({
  products,
  textClass,
  onShopFlyoutChange,
  isHeaderDark = false,
  showNavPill = false,
  scrolled = false,
}: DesktopPrimaryNavProps) {
  const [open, setOpen] = useState(false);
  const [sharedCardHeight, setSharedCardHeight] = useState(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const flyoutRef = useRef<HTMLDivElement>(null);
  const hasFlyout = products.length > 0;

  const setOpenTracked = useCallback(
    (next: boolean) => {
      setOpen(next);
      onShopFlyoutChange?.(next);
    },
    [onShopFlyoutChange]
  );

  const cancelClose = useCallback(() => {
    if (closeTimer.current != null) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      setOpenTracked(false);
      closeTimer.current = null;
    }, CLOSE_DELAY_MS);
  }, [cancelClose, setOpenTracked]);

  const handleOpen = useCallback(() => {
    if (!hasFlyout) return;
    cancelClose();
    setOpenTracked(true);
  }, [cancelClose, setOpenTracked, hasFlyout]);

  useEffect(() => () => cancelClose(), [cancelClose]);

  const updateSharedCardHeight = useCallback(() => {
    if (!open || !hasFlyout || !rootRef.current || !flyoutRef.current) {
      setSharedCardHeight(0);
      return;
    }
    const root = rootRef.current.getBoundingClientRect();
    const fly = flyoutRef.current.getBoundingClientRect();
    setSharedCardHeight(Math.ceil(fly.bottom - root.top + 2 * CARD_PAD_Y));
  }, [open, hasFlyout]);

  useLayoutEffect(() => {
    if (!open || !hasFlyout) {
      setSharedCardHeight(0);
      return;
    }
    const id = requestAnimationFrame(() => {
      updateSharedCardHeight();
    });
    return () => cancelAnimationFrame(id);
  }, [open, hasFlyout, updateSharedCardHeight, products]);

  useEffect(() => {
    if (!open || !hasFlyout) return;
    const ro = new ResizeObserver(() => updateSharedCardHeight());
    if (flyoutRef.current) ro.observe(flyoutRef.current);
    window.addEventListener("resize", updateSharedCardHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateSharedCardHeight);
    };
  }, [open, hasFlyout, updateSharedCardHeight]);

  const handleBlurCapture = useCallback(
    (e: FocusEvent<HTMLDivElement>) => {
      const next = e.relatedTarget as Node | null;
      if (next && e.currentTarget.contains(next)) return;
      scheduleClose();
    },
    [scheduleClose]
  );

  const linkClass =
    open && hasFlyout
      ? `${NAV_LINK_SIZE} ${NAV_LINK_HOVER} text-foreground`
      : `${NAV_LINK_SIZE} ${NAV_LINK_HOVER} ${textClass}`;

  return (
    <div
      ref={rootRef}
      className="relative z-[100] hidden min-w-0 md:block"
      onBlurCapture={handleBlurCapture}
      onMouseLeave={hasFlyout ? scheduleClose : undefined}
    >
      {/* Single shared surface behind nav + mega — absolute only, zero layout shift */}
      {open && hasFlyout && sharedCardHeight > 0 ? (
        <div
          className="pointer-events-none absolute z-[104] rounded-[4px] bg-background/90"
          style={cardShellStyle(sharedCardHeight)}
          aria-hidden
        />
      ) : null}

      <div className="relative inline-block w-fit max-w-full">
        {scrolled ? (
          <Link
            href="/"
            className="absolute right-full top-1/2 z-[112] flex -translate-y-1/2 items-center pr-2 lg:pr-3"
            aria-label="Miracolo home"
          >
            <img
              src="/icon.svg"
              alt=""
              width={842}
              height={595}
              className="h-12 w-auto md:h-16 lg:h-20"
            />
          </Link>
        ) : null}
        <div
          className={`relative z-[110] inline-flex w-fit max-w-full items-center rounded-[4px] py-[10px] pl-5 pr-3 transition-colors duration-500 ease-in-out md:py-3 ${
            showNavPill ? "bg-background/90 hover:bg-transparent" : "bg-transparent"
          }`}
        >
          <nav
            className="relative flex shrink-0 items-center gap-3 overflow-visible md:gap-4"
            aria-label="Main"
          >
            {navLinks.map((link) => {
            return link.href === "/shop" && hasFlyout ? (
              <div
                key={link.href}
                className="flex items-center"
                onMouseEnter={handleOpen}
                onFocusCapture={handleOpen}
              >
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </div>
            ) : (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            );
          })}
          </nav>
        </div>
      </div>

      {hasFlyout ? (
        <div
          ref={flyoutRef}
          className={`absolute top-full z-[110] pt-7 transition-[opacity,visibility] duration-300 ease-in-out ${
            open ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
          }`}
          style={flyoutShellStyle}
          role="region"
          aria-label="Featured products"
          aria-hidden={!open}
          onMouseEnter={handleOpen}
          onMouseLeave={scheduleClose}
        >
          <div className="border-t border-gold/15 py-3 pl-1 pr-0 md:pl-2 md:pr-0">
            <ul className="flex flex-col">
              {products.map((product, listIndex) => {
                const gallerySrc = productGallerySrcAtListIndex(listIndex);
                const href = `/product/${product.handle}`;
                const notes = getFlavourNotes(product);
                return (
                  <li key={product.id}>
                    <Link
                      href={href}
                      className="group/row flex min-w-0 items-center gap-4 py-3 pl-5 pr-2 text-foreground outline-none transition-colors duration-300 ease-in-out hover:bg-gold/8 focus-visible:bg-gold/12 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset"
                    >
                      <div className="relative h-[5.125rem] w-[4rem] shrink-0 self-start overflow-hidden rounded-[4px] bg-transparent">
                        <Image
                          src={gallerySrc}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="text-[10px] uppercase leading-snug tracking-[0.2em]">
                          {product.title}
                        </span>
                        {notes ? (
                          <span className="text-[9px] uppercase leading-snug tracking-[0.16em] text-foreground-muted/85">
                            {notes}
                          </span>
                        ) : null}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="pb-2 pl-5 pr-2 pt-2">
              <Link
                href="/shop"
                className="inline-block text-[10px] uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-light"
              >
                View all
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
