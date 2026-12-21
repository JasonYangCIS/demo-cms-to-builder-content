import { fetchEntries } from "@builder.io/sdk-react";
import { cacheLife, cacheTag } from "next/cache";
import { getBlogList } from "./blog";

const apiKey = process.env.NEXT_PUBLIC_BUILDER_API_KEY!;

export type SiteEntry = { url: string; title: string; description?: string; lastModified?: string };

const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

/**
 * Every published, indexable URL served from Builder: `page` entries, blog
 * posts, and the blog category and author pages. Used by the sitemap and
 * llms.txt, so they come from the same data as the site.
 */
export async function getSiteIndex(): Promise<{ pages: SiteEntry[]; posts: SiteEntry[]; taxonomy: SiteEntry[] }> {
  "use cache";
  cacheLife("minutes");
  cacheTag("builder-site-index");

  const entries = await fetchEntries({ model: "page", apiKey, limit: 100, fields: "id,data.url,data.title,data.description,data.seoDescription,data.noIndex,lastUpdated" });
  const pages = entries.flatMap((e) => {
    const d = (e.data ?? {}) as Record<string, unknown>;
    const url = str(d.url);
    if (!url || d.noIndex === true) return [];
    return [{
      url,
      title: str(d.title) ?? url,
      description: str(d.seoDescription) ?? str(d.description),
      lastModified: typeof e.lastUpdated === "number" ? new Date(e.lastUpdated).toISOString() : undefined,
    }];
  });

  const blog = await getBlogList();
  const posts = blog
    .filter((p) => !p.noIndex)
    .map((p) => ({ url: p.url, title: p.title, description: p.excerpt, lastModified: p.updatedAt ?? p.publishedAt }));

  const categories = new Map<string, SiteEntry>();
  const authors = new Map<string, SiteEntry>();
  for (const p of blog) {
    for (const c of p.categories) {
      categories.set(c.slug, { url: `/blog/category/${c.slug}`, title: c.name, description: c.description });
    }
    if (p.author) authors.set(p.author.slug, { url: `/blog/author/${p.author.slug}`, title: p.author.name, description: p.author.bio });
  }
  const taxonomy = [{ url: "/blog", title: "Blog" }, ...categories.values(), ...authors.values()];

  return { pages, posts, taxonomy };
}
