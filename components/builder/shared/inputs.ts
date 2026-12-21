import type { RegisteredComponent } from "@builder.io/sdk-react";

type Input = NonNullable<RegisteredComponent["inputs"]>[number];

/** File types accepted by image inputs. */
export const IMAGE_TYPES = ["jpeg", "jpg", "png", "webp", "svg", "gif"];

/** The `headingLevel` input shared by blocks that render a main heading. */
export const headingLevelInput = (defaultValue: "h1" | "h2"): Input => ({
  name: "headingLevel",
  type: "text",
  enum: ["h1", "h2"],
  defaultValue,
  helperText: "Use h1 once per page, on the main heading. Use h2 everywhere else.",
});

/** For blocks that read the server pre-fetched data from `builderContext`. */
export const needsBuilderContext: RegisteredComponent["shouldReceiveBuilderProps"] = {
  builderContext: true,
};
