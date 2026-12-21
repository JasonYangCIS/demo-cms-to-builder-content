import Link from "next/link";
import { Suspense } from "react";
import { HeaderCart, HeaderCartFallback } from "./header-cart";
import { NAV_LINKS, SITE_NAME } from "./nav";

/** Site-wide header: brand on the left, main navigation on the right. */
export function SiteHeader() {
  return (
    <header className="border-b border-void-4 bg-void-1">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="font-display text-lg font-bold tracking-wide text-ink-0 hover:text-cyan-3">
          {SITE_NAME}
        </Link>
        <div className="flex items-center gap-5 sm:gap-8">
          <nav aria-label="Main">
            <ul className="flex items-center gap-5 font-mono text-xs uppercase tracking-widest text-ink-1 sm:gap-8">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-cyan-2">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Suspense fallback={<HeaderCartFallback />}>
            <HeaderCart />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
