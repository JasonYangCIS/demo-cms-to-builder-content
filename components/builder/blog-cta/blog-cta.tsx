import { SmartLink } from "@/components/builder/shared/smart-link";
import type { BlogCtaProps } from "./blog-cta.types";

/** Contentful `blogCta`. */
export function BlogCta({ heading, body, actionLabel, actionHref, variant = "default" }: BlogCtaProps) {
  const hasAction = Boolean(actionLabel && actionHref);
  if (!heading && !body && !hasAction) return null;
  return (
    <aside
      className={`chamfer my-10 p-6 sm:p-8 ${
        variant === "emphasis"
          ? "border border-cyan-2/50 bg-void-3"
          : "border border-void-4 bg-void-2"
      }`}
    >
      {heading && (
        <p className="font-display text-xl font-bold tracking-wide text-ink-0">{heading}</p>
      )}
      {body && <p className="mt-2 leading-7 text-ink-1">{body}</p>}
      {hasAction && (
        <SmartLink
          href={actionHref as string}
          className="chamfer mt-5 inline-block bg-cyan-2 px-5 py-2.5 font-mono text-sm font-semibold uppercase tracking-widest text-void-0 transition hover:bg-cyan-3"
        >
          {actionLabel}
        </SmartLink>
      )}
    </aside>
  );
}
