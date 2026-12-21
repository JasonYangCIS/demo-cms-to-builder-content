"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

/**
 * The announcement bar mounts a Builder <Content> in the root layout so the
 * editor can open its model from any page. When the editor is open on an entry
 * of a *different* model (for example a `page`), that second <Content> makes
 * Builder report a "Model Name Mismatch". In that case, render nothing.
 *
 * The editor puts `builder.frameEditing` and `builder.preview=<model>` on the
 * preview URL. Visitors never have those, so the live site is unaffected.
 * Needs a <Suspense> ancestor (the layout has one).
 */
export function HideInOtherModelEditor({
  model,
  children,
}: {
  model: string;
  children: ReactNode;
}) {
  const params = useSearchParams();
  const editingModel = params.get("builder.preview");
  const isEditing = params.has("builder.frameEditing");
  if (isEditing && editingModel && editingModel !== model) return null;
  return <>{children}</>;
}
