"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { isShopSection } from "@/content/navigation";
import type { ProductCard } from "@/lib/shopify/queries";
import { DesktopPrimaryNav } from "./DesktopPrimaryNav";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export interface HeaderProps {
  shopMegaNavProducts?: ProductCard[];
}

export function Header({ shopMegaNavProducts = [] }: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";
  /** Shop listing, collections, PDP — transparent bar + same nav rhythm as shop. */
  const inCommerceFlow = isShopSection(pathname);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /** Home + shop/collection/PDP: no frosted banner; journal/craft/etc. keep sticky fill. */
  const headerBg =
    isHome || inCommerceFlow
      ? "bg-transparent"
      : "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80";

  const isOnDark = isHome && !scrolled;
  /** Nav pill: off at top on home + commerce; on scroll or editorial routes, show. */
  const showNavPill = scrolled || (!isHome && !inCommerceFlow);
  const showHeaderChrome = !((isHome || inCommerceFlow) && !scrolled);
  const textClass = isOnDark
    ? "text-white transition-colors duration-300 ease-in-out hover:text-gold"
    : "text-foreground transition-colors duration-300 ease-in-out hover:text-gold";
  const barClass = isOnDark ? "bg-white" : "bg-foreground";

  const headerChromeBox =
    "inline-flex items-center rounded-[4px] py-[10px] pl-5 pr-3 transition-colors duration-500 ease-in-out md:py-3";
  const headerChromeFill = showHeaderChrome ? "bg-background/90 hover:bg-transparent" : "bg-transparent";

  return (
    <header
      className={`sticky top-0 z-50 w-full overflow-visible transition-colors duration-500 ease-in-out ${headerBg}`}
    >
      <div className="mx-auto grid h-24 max-w-7xl grid-cols-3 items-center px-6 lg:px-8 md:h-32 lg:h-36">
        <div className="relative min-w-0">
          {scrolled ? (
            <Link
              href="/"
              className="absolute left-0 top-1/2 z-[60] flex -translate-y-1/2 md:hidden"
              aria-label="Miracolo home"
            >
              <img
                src="/icon.svg"
                alt=""
                width={842}
                height={595}
                className="h-12 w-auto"
              />
            </Link>
          ) : null}
          <DesktopPrimaryNav
            products={shopMegaNavProducts}
            textClass={textClass}
            isHeaderDark={isOnDark}
            showNavPill={showNavPill}
            scrolled={scrolled}
          />
        </div>

        <div className="flex justify-center">{scrolled ? null : <Logo href="/" size="xl" variant={isOnDark ? "light" : "default"} />}</div>

        <div className="flex items-center justify-end gap-6">
          <div className={`${headerChromeBox} ${headerChromeFill} hidden md:inline-flex`}>
            <Link
              href="/cart"
              className={`inline-flex items-center rounded-[4px] px-3 py-2 text-xs uppercase tracking-widest transition-[color,background-color] duration-300 ease-in-out hover:text-gold ${isOnDark ? "text-white" : "text-foreground"}`}
            >
              Cart
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="flex flex-col gap-1.5 md:hidden"
            aria-label="Open menu"
          >
            <span className={`block h-px w-5 ${barClass}`} />
            <span className={`block h-px w-5 ${barClass}`} />
            <span className={`block h-px w-5 ${barClass}`} />
          </button>
        </div>
      </div>
      <MobileMenu
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        shopMegaNavProducts={shopMegaNavProducts}
      />
    </header>
  );
}
