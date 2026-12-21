import type { RegisteredComponent } from "@builder.io/sdk-react";
import { headingLevelInput, IMAGE_TYPES } from "../shared/inputs";
import { HeroCentered } from "./hero-centered";

export const heroCenteredBuilder: RegisteredComponent = {
  component: HeroCentered,
  name: "Hero Centered",
  inputs: [
    { name: "preheader", type: "text", defaultValue: "Eyebrow" },
    { name: "header", type: "text", required: true, defaultValue: "Your headline here" },
    { name: "body", type: "longText", defaultValue: "A short supporting message." },
    { name: "buttonLabel", type: "text", defaultValue: "Shop now" },
    { name: "buttonLink", type: "url", defaultValue: "/" },
    { name: "backgroundImage", type: "file", allowedFileTypes: IMAGE_TYPES },
    headingLevelInput("h1"),
  ],
};
