import type { RegisteredComponent } from "@builder.io/sdk-react";
import { BlogCta } from "./blog-cta";

export const blogCtaBuilder: RegisteredComponent = {
  component: BlogCta,
  name: "Blog CTA",
  inputs: [
    { name: "heading", type: "text", defaultValue: "Ready to ride?" },
    { name: "body", type: "longText" },
    { name: "actionLabel", type: "text", defaultValue: "Shop now" },
    { name: "actionHref", type: "url", defaultValue: "/" },
    { name: "variant", type: "text", enum: ["default", "emphasis"], defaultValue: "default" },
  ],
};
