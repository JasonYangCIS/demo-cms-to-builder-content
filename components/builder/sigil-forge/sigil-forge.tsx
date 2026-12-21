import { SafeImage } from "@/components/builder/shared/safe-image";
import { SmartLink } from "@/components/builder/shared/smart-link";
import type { SigilForgeProps } from "./sigil-forge.types";

/** Contentful `componentHeroSplit`. Split hero: copy on one side, framed image on the other. */
export function SigilForge({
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
  imagePosition = "right",
  frameLabel,
  frameFootLeft,
  frameFootRight,
}: SigilForgeProps) {
  const Heading = headingLevel;
  const imageFirst = imagePosition === "left";

  return (
    <section className="bg-void-1 px-4 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className={imageFirst ? "lg:order-2" : undefined}>
          {eyebrow && (
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-cyan-2">
              {eyebrow}
            </p>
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
          {body && <p className="mt-5 max-w-xl text-lg leading-8 text-ink-1">{body}</p>}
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
        </div>

        <figure className={imageFirst ? "lg:order-1" : undefined}>
          <div className="chamfer border border-cyan-2/30 bg-void-2 p-3">
            {frameLabel && (
              <p className="mb-2 font-mono text-[0.7rem] uppercase tracking-[0.25em] text-ink-2">
                {frameLabel}
              </p>
            )}
            <div className="relative aspect-[4/3] bg-void-3">
              {image && (
                <SafeImage
                  src={image}
                  alt={imageAlt ?? ""}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              )}
            </div>
            {(frameFootLeft || frameFootRight) && (
              <figcaption className="mt-2 flex justify-between font-mono text-[0.7rem] uppercase tracking-[0.25em] text-ink-2">
                <span>{frameFootLeft}</span>
                <span>{frameFootRight}</span>
              </figcaption>
            )}
          </div>
        </figure>
      </div>
    </section>
  );
}
