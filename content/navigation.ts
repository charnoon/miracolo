export const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Journal", href: "/journal" },
  { label: "Craft", href: "/craft" },
];

/** True when the Shop area of the site is active (shop listing, collection, or product). */
export function isShopSection(pathname: string | null): boolean {
  if (!pathname) return false;
  return (
    pathname === "/shop" ||
    pathname.startsWith("/shop/") ||
    pathname.startsWith("/product/")
  );
}

export const footerLinks = {
  discover: [
    { label: "Shop", href: "/shop" },
    { label: "Journal", href: "/journal" },
    { label: "Craft", href: "/craft" },
  ],
  support: [
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
    { label: "Stockists", href: "/stockists" },
    { label: "Gifting", href: "/gifting" },
  ],
  legal: [
    { label: "Shipping & Returns", href: "/policies/shipping-returns" },
    { label: "Terms", href: "/policies/terms" },
    { label: "Privacy", href: "/policies/privacy" },
    { label: "Accessibility", href: "/accessibility" },
    { label: "Cookie Preferences", href: "/cookie-preferences" },
  ],
};

export const newsletterCta = "Join our world";
