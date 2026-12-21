import type { RegisteredComponent } from "@builder.io/sdk-react";
import { BlogTable } from "./blog-table";

export const blogTableBuilder: RegisteredComponent = {
  component: BlogTable,
  name: "Blog Table",
  inputs: [
    { name: "caption", type: "text" },
    {
      name: "columns",
      type: "list",
      defaultValue: [{ header: "Name" }, { header: "Value" }],
      subFields: [{ name: "header", type: "text", required: true }],
    },
    {
      name: "rows",
      type: "list",
      helperText: "Each row needs one cell per column, in column order.",
      defaultValue: [{ cells: [{ value: "Row" }, { value: "Cell" }] }],
      subFields: [
        {
          name: "cells",
          type: "list",
          subFields: [{ name: "value", type: "text" }],
        },
      ],
    },
  ],
};
