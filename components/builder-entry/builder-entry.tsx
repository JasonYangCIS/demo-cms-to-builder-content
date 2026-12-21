"use client";

import { Content, type BuilderContent } from "@builder.io/sdk-react";
import { customComponents } from "@/builder-registry";

/**
 * Client boundary for rendering a Builder entry, shared by the catch-all page
 * route and the site-wide announcement bar. Registered components are client
 * components; anything they need from the server (Shopify products) is passed
 * in through `data`, so it is rendered from props rather than fetched here.
 */
export function BuilderEntry({
  content,
  apiKey,
  model,
  data,
}: {
  content: BuilderContent | null;
  apiKey: string;
  model: string;
  data?: Record<string, unknown>;
}) {
  return (
    <Content
      content={content}
      model={model}
      apiKey={apiKey}
      customComponents={customComponents}
      data={data}
    />
  );
}
