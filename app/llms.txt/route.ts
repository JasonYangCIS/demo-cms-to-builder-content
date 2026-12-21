import { getSiteIndex, type SiteEntry } from "@/lib/builder/site-index";
import { SITE_URL } from "@/lib/site";

const line = (e: SiteEntry) =>
  `- [${e.title}](${SITE_URL}${e.url})${e.description ? `: ${e.description.replace(/\s+/g, " ").trim()}` : ""}`;

/** Plain-text index of the site for agents, generated from the same Builder data as the sitemap. */
export async function GET() {
  const { pages, posts, taxonomy } = await getSiteIndex();
  const body = [
    "# Demo: CMS to Builder Content",
    "",
    "> Next.js demo site whose pages and blog are managed in Builder Content.",
    "",
    "## Pages",
    ...pages.map(line),
    "",
    "## Blog",
    ...taxonomy.filter((t) => t.url === "/blog").map(line),
    ...posts.map(line),
    "",
    "## Blog categories and authors",
    ...taxonomy.filter((t) => t.url !== "/blog").map(line),
    "",
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
