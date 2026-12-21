import type { BlogCalloutProps } from "./blog-callout.types";

const VARIANTS = {
  note: { box: "border-cyan-2/40 bg-cyan-2/10", label: "Note" },
  warning: { box: "border-danger/50 bg-danger/10", label: "Warning" },
} as const;

/** Contentful `blogCallout`. Unknown variants render as a note. */
export function BlogCallout({ title, body, variant = "note" }: BlogCalloutProps) {
  if (!title && !body) return null;
  const v = VARIANTS[variant] ?? VARIANTS.note;
  return (
    <aside aria-label={title ?? v.label} className={`my-8 border-l-4 p-5 ${v.box}`}>
      <p className="font-mono text-xs uppercase tracking-widest text-ink-2">{v.label}</p>
      {title && (
        <p className="mt-1 font-display text-lg font-semibold text-ink-0">{title}</p>
      )}
      {body && <p className="mt-2 leading-7 text-ink-1">{body}</p>}
    </aside>
  );
}
