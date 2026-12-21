import { fetchEntries } from "@builder.io/sdk-react";
import { cacheLife, cacheTag } from "next/cache";

const apiKey = process.env.NEXT_PUBLIC_BUILDER_API_KEY!;

export type BlogListItem = {
  id: string;
  url: string;
  title: string;
  excerpt?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  readingTimeMinutes?: number;
  publishedAt?: string;
  updatedAt?: string;
  featured: boolean;
  categories: { name: string; slug: string }[];
  author?: string;
};

type Ref = { value?: { data?: Record<string, unknown> } } | undefined;

const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

/**
 * Published `blog-article` entries for the listing page. Cached for a few
 * minutes and tagged so `revalidateTag("builder-blog")` can refresh it. Errors
 * are thrown on purpose: a thrown error is not stored in the cache.
 */
export async function getBlogList(): Promise<BlogListItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("builder-blog");
  const entries = await fetchEntries({
    model: "blog-article",
    apiKey,
    limit: 100,
    options: { includeRefs: true, noTraverse: false },
    fields: "id,data",
  });
  const items = entries.flatMap((e) => {
    const d = (e.data ?? {}) as Record<string, unknown>;
    const url = str(d.url);
    const title = str(d.title);
    if (!e.id || !url || !title) return [];
    const categories = Array.isArray(d.categories)
      ? d.categories.flatMap((c: { category?: Ref }) => {
          const cd = c?.category?.value?.data;
          const name = str(cd?.name);
          return name ? [{ name, slug: str(cd?.slug) ?? "" }] : [];
        })
      : [];
    return [
      {
        id: e.id,
        url,
        title,
        excerpt: str(d.excerpt) ?? str(d.description),
        featuredImage: str(d.featuredImage),
        featuredImageAlt: str(d.featuredImageAlt),
        readingTimeMinutes: typeof d.readingTimeMinutes === "number" ? d.readingTimeMinutes : undefined,
        publishedAt: str(d.publishedAt),
        updatedAt: str(d.updatedAt),
        featured: d.featured === true,
        categories,
        author: str((d.author as Ref)?.value?.data?.name),
      } satisfies BlogListItem,
    ];
  });
  // Newest first by publish date (falling back to updated date), then title.
  const when = (i: BlogListItem) => Date.parse(i.publishedAt ?? i.updatedAt ?? "") || 0;
  return items.sort((a, b) => when(b) - when(a) || a.title.localeCompare(b.title));
}
