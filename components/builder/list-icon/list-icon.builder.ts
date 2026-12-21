import type { RegisteredComponent } from "@builder.io/sdk-react";
import { ListIcon } from "./list-icon";

export const listIconBuilder: RegisteredComponent = {
  component: ListIcon,
  name: "List Icon",
  inputs: [
    { name: "label", type: "text", helperText: "Accessible name for the list." },
    {
      name: "items",
      type: "list",
      defaultValue: [
        { iconName: "Truck", label: "Free shipping" },
        { iconName: "ShieldCheck", label: "2 year warranty" },
        { iconName: "RotateCcw", label: "30 day returns" },
        { iconName: "Headphones", label: "Expert support" },
      ],
      subFields: [
        {
          name: "iconName",
          type: "text",
          defaultValue: "Star",
          helperText: "A lucide icon name, e.g. Truck or shield-check. See lucide.dev/icons.",
        },
        { name: "label", type: "text", defaultValue: "Label" },
      ],
    },
  ],
};
