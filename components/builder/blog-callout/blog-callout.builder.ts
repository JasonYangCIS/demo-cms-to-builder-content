import type { RegisteredComponent } from "@builder.io/sdk-react";
import { BlogCallout } from "./blog-callout";

export const blogCalloutBuilder: RegisteredComponent = {
  component: BlogCallout,
  name: "Blog Callout",
  inputs: [
    { name: "title", type: "text" },
    { name: "body", type: "longText" },
    { name: "variant", type: "text", enum: ["note", "warning"], defaultValue: "note" },
  ],
};
