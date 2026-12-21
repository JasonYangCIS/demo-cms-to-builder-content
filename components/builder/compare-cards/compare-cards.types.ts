import type { BuilderContextInterface } from "@builder.io/sdk-react";

export interface CompareCardsProps {
  items?: { productHandle?: string; label?: string; image?: string }[];
  builderContext?: BuilderContextInterface;
}
