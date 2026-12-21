import { SafeImage } from "@/components/builder/shared/safe-image";
import { SmartLink } from "@/components/builder/shared/smart-link";
import type { HeroCenteredProps } from "./hero-centered.types";

/** Contentful `componentHero`. Centered hero with an optional background image. */
export function HeroCentered({
  preheader,
  header,
  body,
  buttonLabel,
  buttonLink,
  backgroundImage,
  headingLevel = "h1",
}: HeroCenteredProps) {
  const Heading = headingLevel;
  return (
    <section className="relative isolate flex min-h-[28rem] items-center justify-center overflow-hidden bg-void-2 px-4 py-20 text-center">
      {backgroundImage && (
        <>
          <SafeImage
            src={backgroundImage}
            alt=""
            fill
            sizes="100vw"
            priority={headingLevel === "h1"}
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-void-0/60" aria-hidden />
        </>
      )}
      <div className="mx-auto max-w-3xl">
        {preheader && (
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-cyan-2">
            {preheader}
          </p>
        )}
        <Heading className="font-display text-4xl font-bold tracking-wide text-ink-0 sm:text-5xl">
          {header}
        </Heading>
        {body && (
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-ink-1">{body}</p>
        )}
        {buttonLabel && buttonLink && (
          <SmartLink
            href={buttonLink}
            className="chamfer mt-8 inline-block bg-cyan-2 px-6 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-void-0 transition hover:bg-cyan-3"
          >
            {buttonLabel}
          </SmartLink>
        )}
      </div>
    </section>
  );
}
