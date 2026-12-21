"use client";

import { Content, type BuilderContent } from "@builder.io/sdk-react";
import { customComponents } from "@/builder-registry";

export function BuilderPage({
  content,
  apiKey,
}: {
  content: BuilderContent | null;
  apiKey: string;
}) {
  return (
    <Content
      content={content}
      model="page"
      apiKey={apiKey}
      customComponents={customComponents}
    />
  );
}
