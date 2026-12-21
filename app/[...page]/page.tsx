import { notFound } from "next/navigation";
import { fetchOneEntry, getBuilderSearchParams } from "@builder.io/sdk-react";
import { BuilderPage } from "./builder-content";

const apiKey = process.env.NEXT_PUBLIC_BUILDER_API_KEY!;

// Builder content is fetched per request; allow a blocking route so unknown
// paths still return a real 404 status.
export const instant = false;

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ page: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { page } = await params;
  const query = await searchParams;
  const urlPath = "/" + (page?.join("/") ?? "");

  const content = await fetchOneEntry({
    model: "page",
    apiKey,
    options: getBuilderSearchParams(query as Record<string, string>),
    userAttributes: { urlPath },
  });

  const isPreviewing = Boolean(query["builder.preview"]);
  if (!content && !isPreviewing) notFound();

  return <BuilderPage content={content} apiKey={apiKey} />;
}
