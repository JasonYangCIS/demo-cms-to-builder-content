"use client";

import { DynamicIcon, type IconName } from "lucide-react/dynamic";
import type { ListIconProps } from "./list-icon.types";

/** Accepts "ShieldCheck" (the name used in the old content) or "shield-check". */
const toIconName = (name?: string): IconName =>
  (name ?? "")
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase() as IconName;

/**
 * Contentful `componentListIcon`. Icons are lucide names. DynamicIcon loads
 * each icon on demand, so the whole icon set is not in the page bundle.
 */
export function ListIcon({ label, items = [] }: ListIconProps) {
  if (items.length === 0) return null;
  return (
    <section className="border-y border-void-4 bg-void-2 px-4 py-10">
      <ul
        className="mx-auto grid max-w-7xl grid-cols-2 gap-6 lg:grid-cols-4"
        aria-label={label}
      >
        {items.map((item, i) => (
          <li
            key={`${item.iconName}-${item.label}-${i}`}
            className="flex flex-col items-center gap-3 text-center"
          >
            <DynamicIcon
              name={toIconName(item.iconName)}
              fallback={() => <span className="size-8" aria-hidden />}
              className="size-8 text-cyan-2"
              aria-hidden
            />
            <span className="font-mono text-xs uppercase tracking-widest text-ink-1">
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
