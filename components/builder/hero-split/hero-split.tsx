import { SafeImage } from "@/components/builder/shared/safe-image";
import { SmartLink } from "@/components/builder/shared/smart-link";
import type { HeroSplitProps } from "./hero-split.types";

/**
 * Contentful `componentHeroSplit`. On mobile the image runs full width with
 * the copy below it; from the `lg` breakpoint the image is on the left and
 * the copy on the right.
 */
export function HeroSplit({
  eyebrow,
  heading,
  headingAccent,
  body,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  image,
  imageAlt,
  headingLevel = "h2",
}: HeroSplitProps) {
  const Heading = headingLevel;
  return (
    <section className="grid bg-void-1 lg:min-h-[32rem] lg:grid-cols-2">
      {image && (
        <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:min-h-full">
          <SafeImage
            src={image}
            alt={imageAlt ?? ""}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority={headingLevel === "h1"}
            className="object-cover"
          />
        </div>
      )}
      <div
        className={`flex flex-col justify-center px-4 py-10 sm:px-8 lg:px-16 lg:py-16 ${
          image ? "" : "lg:col-span-2"
        }`}
      >
        {eyebrow && (
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-cyan-2">{eyebrow}</p>
        )}
        <Heading className="font-display text-4xl font-bold leading-tight tracking-wide text-ink-0 sm:text-5xl">
          {heading}
          {headingAccent && (
            <>
              {" "}
              <span className="text-violet-2">{headingAccent}</span>
            </>
          )}
        </Heading>
        {body && <p className="mt-5 max-w-xl whitespace-pre-line text-lg leading-8 text-ink-1">{body}</p>}
        {((ctaLabel && ctaHref) || (secondaryCtaLabel && secondaryCtaHref)) && (
          <div className="mt-8 flex flex-wrap gap-4">
            {ctaLabel && ctaHref && (
              <SmartLink
                href={ctaHref}
                className="chamfer bg-cyan-2 px-6 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-void-0 transition hover:bg-cyan-3"
              >
                {ctaLabel}
              </SmartLink>
            )}
            {secondaryCtaLabel && secondaryCtaHref && (
              <SmartLink
                href={secondaryCtaHref}
                className="chamfer border border-cyan-2/40 px-6 py-3 font-mono text-sm uppercase tracking-widest text-cyan-2 transition hover:border-cyan-2 hover:text-cyan-3"
              >
                {secondaryCtaLabel}
              </SmartLink>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
