import type { RegisteredComponent } from "@builder.io/sdk-react";
import { headingLevelInput, IMAGE_TYPES } from "../shared/inputs";
import { HeroSplit } from "./hero-split";

/** Fields mirror the Contentful `componentHeroSplit` content type. */
export const heroSplitBuilder: RegisteredComponent = {
  component: HeroSplit,
  name: "Hero Split",
  inputs: [
    { name: "eyebrow", type: "text" },
    { name: "heading", type: "text", required: true, defaultValue: "Your headline here" },
    { name: "headingAccent", type: "text", helperText: "Shown after the heading, in the accent color." },
    { name: "body", type: "longText" },
    { name: "ctaLabel", type: "text" },
    { name: "ctaHref", type: "url" },
    { name: "secondaryCtaLabel", type: "text" },
    { name: "secondaryCtaHref", type: "url" },
    { name: "image", type: "file", allowedFileTypes: IMAGE_TYPES, helperText: "Full width on mobile, left half on desktop." },
    { name: "imageAlt", type: "text" },
    headingLevelInput("h2"),
  ],
};
