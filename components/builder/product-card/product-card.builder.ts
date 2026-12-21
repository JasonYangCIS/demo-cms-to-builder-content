import type { RegisteredComponent } from "@builder.io/sdk-react";
import { needsBuilderContext } from "../shared/inputs";
import { ProductCard } from "./product-card";

/** The name is also looked up in lib/builder/shopify-data.ts (server pre-fetch). */
export const productCardBuilder: RegisteredComponent = {
  component: ProductCard,
  name: "Product Card",
  shouldReceiveBuilderProps: needsBuilderContext,
  inputs: [
    { name: "productHandle", type: "text", required: true, helperText: "The Shopify product handle." },
  ],
};
