import type { MetadataRoute } from "next";
import { getSiteIndex } from "@/lib/builder/site-index";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { pages, posts, taxonomy } = await getSiteIndex();
  const seen = new Set<string>();
  return [...pages, ...posts, ...taxonomy].flatMap((e) => {
    if (seen.has(e.url)) return [];
    seen.add(e.url);
    return [{ url: `${SITE_URL}${e.url === "/" ? "" : e.url}`, ...(e.lastModified ? { lastModified: e.lastModified } : {}) }];
  });
}
