import type { RegisteredComponent } from "@builder.io/sdk-react";
import { headingLevelInput } from "../shared/inputs";
import { FaqList } from "./faq-list";

/**
 * The name is also looked up in lib/builder/sanitize-content.ts, which
 * sanitizes each item's `answer` HTML on the server. Keep the two in step.
 */
export const faqListBuilder: RegisteredComponent = {
  component: FaqList,
  name: "FAQ List",
  inputs: [
    { name: "heading", type: "text", defaultValue: "Frequently asked questions" },
    {
      name: "items",
      type: "list",
      defaultValue: [{ question: "A question?", answer: "<p>An answer.</p>" }],
      subFields: [
        { name: "question", type: "text", required: true },
        { name: "answer", type: "richText", required: true },
      ],
    },
    headingLevelInput("h2"),
  ],
};
