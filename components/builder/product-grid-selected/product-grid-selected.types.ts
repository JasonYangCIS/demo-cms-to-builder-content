import type { BuilderContextInterface } from "@builder.io/sdk-react";

export interface ProductGridSelectedProps {
  heading?: string;
  headingLevel?: "h1" | "h2";
  handles?: { shopifyProductHandle?: string }[];
  builderContext?: BuilderContextInterface;
}
