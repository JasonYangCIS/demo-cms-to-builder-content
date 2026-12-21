import { cache } from "react";
import { fetchOneEntry, getBuilderSearchParams } from "@builder.io/sdk-react";

const apiKey = process.env.NEXT_PUBLIC_BUILDER_API_KEY!;

/** Models whose entries are served by URL, in lookup order. */
export const PAGE_MODELS = ["page", "blog-article"] as const;
export type PageModel = (typeof PAGE_MODELS)[number];

/**
 * Finds the Builder entry for a URL path across the page-kind models
 * (`page`, then `blog-article`). Wrapped in React `cache` so the page and
 * `generateMetadata` share one lookup per request.
 *
 * `search` is the serialized query string, not an object, so `cache` can
 * key on it.
 */
export const getPageEntry = cache(async (urlPath: string, search: string, isPreviewing: boolean) => {
  const query = Object.fromEntries(new URLSearchParams(search));
  for (const model of PAGE_MODELS) {
    const content = await fetchOneEntry({
      model,
      apiKey,
      options: {
        ...getBuilderSearchParams(query),
        // Resolve the author and category references on blog posts.
        ...(model === "blog-article" ? { includeRefs: true } : {}),
        // Local development only: `?builder.preview=<model>` shows draft entries.
        // Production never serves drafts from this route.
        ...(isPreviewing && process.env.NODE_ENV !== "production"
          ? { includeUnpublished: true }
          : {}),
      },
      userAttributes: { urlPath },
    });
    if (content) return { model: model as PageModel, content };
  }
  return null;
});
