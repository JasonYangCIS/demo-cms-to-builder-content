import type { RegisteredComponent } from "@builder.io/sdk-react";
import { AnnouncementBar } from "./announcement-bar";

export const announcementBarBuilder: RegisteredComponent = {
  component: AnnouncementBar,
  name: "Announcement Bar",
  inputs: [
    { name: "message", type: "text", required: true, defaultValue: "Free shipping on orders over $100" },
    { name: "href", type: "url", helperText: "Optional. Makes the whole bar a link." },
  ],
};
