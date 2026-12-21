import type { RegisteredComponent } from "@builder.io/sdk-react";
import { headingLevelInput, needsBuilderContext } from "../shared/inputs";
import { ProductGridSelected } from "./product-grid-selected";

/** The name is also looked up in lib/builder/shopify-data.ts (server pre-fetch). */
export const productGridSelectedBuilder: RegisteredComponent = {
  component: ProductGridSelected,
  name: "Product Grid Selected",
  shouldReceiveBuilderProps: needsBuilderContext,
  inputs: [
    { name: "heading", type: "text", defaultValue: "Featured" },
    {
      name: "handles",
      type: "list",
      subFields: [{ name: "shopifyProductHandle", type: "text", required: true }],
      helperText: "Products appear in this order.",
    },
    headingLevelInput("h2"),
  ],
};
