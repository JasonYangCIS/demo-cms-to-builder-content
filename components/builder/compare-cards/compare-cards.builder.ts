import type { RegisteredComponent } from "@builder.io/sdk-react";
import { IMAGE_TYPES, needsBuilderContext } from "../shared/inputs";
import { CompareCards } from "./compare-cards";

/** The name is also looked up in lib/builder/shopify-data.ts (server pre-fetch). */
export const compareCardsBuilder: RegisteredComponent = {
  component: CompareCards,
  name: "Compare Cards",
  shouldReceiveBuilderProps: needsBuilderContext,
  inputs: [
    {
      name: "items",
      type: "list",
      subFields: [
        { name: "productHandle", type: "text", required: true },
        { name: "label", type: "text", helperText: "Overrides the Shopify product title." },
        { name: "image", type: "file", allowedFileTypes: IMAGE_TYPES, helperText: "Overrides the Shopify product image." },
      ],
    },
  ],
};
