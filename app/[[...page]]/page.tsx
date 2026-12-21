import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostShell } from "@/components/blog/post-shell";
import { BuilderEntry } from "@/components/builder-entry/builder-entry";
import { getPageEntry, PAGE_MODELS } from "@/lib/builder/entry";
import { sanitizeRichTextInputs } from "@/lib/builder/sanitize-content";
import { prefetchShopifyData } from "@/lib/shopify/prefetch";

const apiKey = process.env.NEXT_PUBLIC_BUILDER_API_KEY!;

// Optional catch-all, so "/" is served by the Builder `page` entry too (a
// separate app/page.tsx would take precedence over it).
// Builder content is fetched per request; allow a blocking route so unknown
// paths still return a real 404 status.
export const instant = false;

type PageProps = {
  params: Promise<{ page?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function resolve({ params, searchParams }: PageProps) {
  const { page } = await params;
  const query = await searchParams;
  const urlPath = "/" + (page?.join("/") ?? "");
  const search = new URLSearchParams(
    Object.entries(query).flatMap(([k, v]) => (v === undefined ? [] : [[k, Array.isArray(v) ? v[0] : v]])),
  ).toString();
  const isPreviewing = Boolean(query["builder.preview"]);
  const found = await getPageEntry(urlPath, search, isPreviewing);
  return { found, isPreviewing };
}

const text = (value: unknown) => (typeof value === "string" && value.trim() ? value : undefined);

/** SEO fields stored on the Builder entry (see docs/post-migration.md). */
export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { found } = await resolve(props);
  const data = found?.content.data;
  if (!data) return {};
  const title = text(data.seoTitle) ?? text(data.title);
  const description = text(data.seoDescription) ?? text(data.description);
  const canonical = text(data.canonicalUrl);
  const ogImage = text(data.ogImage);
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(canonical ? { alternates: { canonical } } : {}),
    ...(data.noIndex === true ? { robots: { index: false, follow: false } } : {}),
    ...(ogImage ? { openGraph: { title, description, images: [ogImage] } } : {}),
  };
}

export default async function Page(props: PageProps) {
  const { found, isPreviewing } = await resolve(props);
  if (!found && !isPreviewing) notFound();

  const content = found?.content ?? null;
  const model = found?.model ?? PAGE_MODELS[0];

  // Fetch the Shopify products the entry's blocks need here, on the server,
  // and hand them down as data. The blocks render from props.
  const shopify = await prefetchShopifyData(content?.data?.blocks);

  const entry = (
    <BuilderEntry
      model={model}
      content={sanitizeRichTextInputs(content)}
      apiKey={apiKey}
      data={{ shopify }}
    />
  );
  return model === "blog-article" && content?.data ? (
    <PostShell data={content.data}>{entry}</PostShell>
  ) : (
    entry
  );
}
