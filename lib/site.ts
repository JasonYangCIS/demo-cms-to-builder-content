/** Public origin of the site, used for the sitemap, llms.txt and JSON-LD. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://demo-cms-to-builder-content.vercel.app").replace(/\/$/, "");
