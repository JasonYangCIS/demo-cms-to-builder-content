export interface SigilForgeProps {
  eyebrow?: string;
  heading: string;
  headingAccent?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  image?: string;
  imageAlt?: string;
  headingLevel?: "h1" | "h2";
  imagePosition?: "left" | "right";
  frameLabel?: string;
  frameFootLeft?: string;
  frameFootRight?: string;
}
