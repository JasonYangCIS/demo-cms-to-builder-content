import { notFound } from "next/navigation";
import { fetchOneEntry, getBuilderSearchParams } from "@builder.io/sdk-react";
import { BuilderEntry } from "@/components/builder-entry/builder-entry";
import { sanitizeRichTextInputs } from "@/lib/builder/sanitize-content";
import { prefetchShopifyData } from "@/lib/shopify/prefetch";

const apiKey = process.env.NEXT_PUBLIC_BUILDER_API_KEY!;

// Optional catch-all, so "/" is served by the Builder `page` entry too (a
// separate app/page.tsx would take precedence over it).
// Builder content is fetched per request; allow a blocking route so unknown
// paths still return a real 404 status.
export const instant = false;

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ page?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { page } = await params;
  const query = await searchParams;
  const urlPath = "/" + (page?.join("/") ?? "");

  const isPreviewing = Boolean(query["builder.preview"]);

  const content = await fetchOneEntry({
    model: "page",
    apiKey,
    options: {
      ...getBuilderSearchParams(query as Record<string, string>),
      // Local development only: `?builder.preview=page` shows draft entries.
      // Production never serves drafts from this route.
      ...(isPreviewing && process.env.NODE_ENV !== "production"
        ? { includeUnpublished: true }
        : {}),
    },
    userAttributes: { urlPath },
  });

  if (!content && !isPreviewing) notFound();

  // Fetch the Shopify products the entry's blocks need here, on the server,
  // and hand them down as data. The blocks render from props.
  const shopify = await prefetchShopifyData(content?.data?.blocks);

  return (
    <BuilderEntry
      model="page"
      content={sanitizeRichTextInputs(content)}
      apiKey={apiKey}
      data={{ shopify }}
    />
  );
}
