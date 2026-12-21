import type { RegisteredComponent } from "@builder.io/sdk-react";
import { headingLevelInput, IMAGE_TYPES } from "../shared/inputs";
import { SigilForge } from "./sigil-forge";

export const sigilForgeBuilder: RegisteredComponent = {
  component: SigilForge,
  name: "Sigil Forge",
  inputs: [
    { name: "eyebrow", type: "text" },
    { name: "heading", type: "text", required: true, defaultValue: "Forge your own" },
    { name: "headingAccent", type: "text", helperText: "Shown after the heading, in the accent color." },
    { name: "body", type: "longText" },
    { name: "ctaLabel", type: "text", defaultValue: "Shop now" },
    { name: "ctaHref", type: "url", defaultValue: "/" },
    { name: "secondaryCtaLabel", type: "text" },
    { name: "secondaryCtaHref", type: "url" },
    { name: "image", type: "file", allowedFileTypes: IMAGE_TYPES },
    { name: "imageAlt", type: "text" },
    { name: "imagePosition", type: "text", enum: ["right", "left"], defaultValue: "right" },
    { name: "frameLabel", type: "text" },
    { name: "frameFootLeft", type: "text" },
    { name: "frameFootRight", type: "text" },
    headingLevelInput("h2"),
  ],
};
