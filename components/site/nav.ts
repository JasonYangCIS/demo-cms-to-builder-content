export const SITE_NAME = "Demo: CMS to Builder";

export type NavLink = { label: string; href: string };

/** Shown in the header and the footer. */
export const NAV_LINKS: NavLink[] = [
  { label: "Shop", href: "/collections/all" },
  { label: "Blog", href: "/blog" },
];

/** Footer only. */
export const FOOTER_LINKS: NavLink[] = [
  { label: "Sitemap", href: "/sitemap.xml" },
  { label: "llms.txt", href: "/llms.txt" },
];
