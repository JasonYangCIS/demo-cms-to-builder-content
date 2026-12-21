import type { RegisteredComponent } from "@builder.io/sdk-react";
import { Hero } from "@/components/builder/hero";
import { FeatureGrid } from "@/components/builder/feature-grid";
import { CallToAction } from "@/components/builder/call-to-action";

export const customComponents: RegisteredComponent[] = [
  {
    component: Hero,
    name: "Hero",
    inputs: [
      { name: "heading", type: "text", defaultValue: "Your headline here" },
      { name: "subheading", type: "longText", defaultValue: "A short supporting message." },
      { name: "ctaText", type: "text", defaultValue: "Get started" },
      { name: "ctaLink", type: "url", defaultValue: "/" },
    ],
  },
  {
    component: FeatureGrid,
    name: "Feature Grid",
    inputs: [
      { name: "heading", type: "text", defaultValue: "Features" },
      {
        name: "features",
        type: "list",
        defaultValue: [
          { title: "Feature one", description: "Describe the first feature." },
          { title: "Feature two", description: "Describe the second feature." },
          { title: "Feature three", description: "Describe the third feature." },
        ],
        subFields: [
          { name: "title", type: "text", defaultValue: "Feature" },
          { name: "description", type: "longText", defaultValue: "Description" },
        ],
      },
    ],
  },
  {
    component: CallToAction,
    name: "Call To Action",
    inputs: [
      { name: "heading", type: "text", defaultValue: "Ready to start?" },
      { name: "body", type: "longText", defaultValue: "Tell visitors what to do next." },
      { name: "buttonText", type: "text", defaultValue: "Contact us" },
      { name: "buttonLink", type: "url", defaultValue: "/" },
    ],
  },
];
