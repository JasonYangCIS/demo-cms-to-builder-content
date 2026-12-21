import Link from "next/link";
import { FOOTER_LINKS, NAV_LINKS, SITE_NAME } from "./nav";

/** The year is read inside a cache scope so the footer can be prerendered. */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

/** Site-wide footer: brand, navigation and utility links. */
export async function SiteFooter() {
  const year = await currentYear();
  return (
    <footer className="border-t border-void-4 bg-void-1">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2">
        <div>
          <p className="font-display text-lg font-bold tracking-wide text-ink-0">{SITE_NAME}</p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-ink-2">
            Next.js demo site whose pages and blog are managed in Builder Content.
          </p>
        </div>
        <nav aria-label="Footer" className="sm:justify-self-end">
          <ul className="grid gap-2 font-mono text-xs uppercase tracking-widest text-ink-1">
            {[...NAV_LINKS, ...FOOTER_LINKS].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-cyan-2">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-void-4 px-4 py-4 text-center font-mono text-xs text-ink-3">
        © {year} {SITE_NAME}
      </div>
    </footer>
  );
}
