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
  categories: { name: string; slug: string; description?: string }[];
  author?: { name: string; slug: string; role?: string; bio?: string };
  noIndex: boolean;
};

type Ref = { value?: { data?: Record<string, unknown> } } | undefined;

const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

function authorOf(ref: Ref): BlogListItem["author"] {
  const a = ref?.value?.data;
  const name = str(a?.name);
  const slug = str(a?.slug);
  return name && slug ? { name, slug, role: str(a?.role), bio: str(a?.bio) } : undefined;
}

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
          const slug = str(cd?.slug);
          return name && slug ? [{ name, slug, description: str(cd?.description) }] : [];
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
        author: authorOf(d.author as Ref),
        noIndex: d.noIndex === true,
      } satisfies BlogListItem,
    ];
  });
  // Newest first by publish date (falling back to updated date), then title.
  const when = (i: BlogListItem) => Date.parse(i.publishedAt ?? i.updatedAt ?? "") || 0;
  return items.sort((a, b) => when(b) - when(a) || a.title.localeCompare(b.title));
}

export async function getPostsByCategory(slug: string) {
  const posts = (await getBlogList()).filter((p) => p.categories.some((c) => c.slug === slug));
  const category = posts[0]?.categories.find((c) => c.slug === slug);
  return category ? { category, posts } : null;
}

export async function getPostsByAuthor(slug: string) {
  const posts = (await getBlogList()).filter((p) => p.author?.slug === slug);
  const author = posts[0]?.author;
  return author ? { author, posts } : null;
}
