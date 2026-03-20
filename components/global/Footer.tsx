import Link from "next/link";
import { footerLinks, newsletterCta } from "@/content/navigation";
import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="bg-background-alt">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-12 flex flex-col items-center gap-6">
          <p className="max-w-md text-center text-xs uppercase tracking-widest text-foreground-muted">
            {newsletterCta}
          </p>
          <NewsletterForm />
        </div>
        <div className="grid gap-12 pt-12 md:grid-cols-3">
          <div>
            <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-foreground">
              Discover
            </h3>
            <ul className="space-y-3">
              {footerLinks.discover.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs uppercase tracking-widest text-foreground-muted transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-foreground">
              Support
            </h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs uppercase tracking-widest text-foreground-muted transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-foreground">
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs uppercase tracking-widest text-foreground-muted transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-24 flex w-full items-end justify-end pb-8 md:mt-32 lg:mt-40 lg:pb-12 xl:mt-48 xl:pb-16">
        <Logo href="/" size="display" className="shrink-0 leading-none" />
      </div>
    </footer>
  );
}
