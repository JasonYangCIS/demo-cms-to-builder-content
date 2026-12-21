/* eslint-disable @next/next/no-img-element */
import Image from "next/image";

const OPTIMIZED_HOSTS = new Set(["cdn.builder.io", "cdn.shopify.com"]);

function isOptimizable(src: string): boolean {
  if (src.startsWith("/")) return true;
  try {
    const u = new URL(src);
    return u.protocol === "https:" && OPTIMIZED_HOSTS.has(u.hostname);
  } catch {
    return false;
  }
}

type Props = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
} & ({ fill: true } | { fill?: false; width: number; height: number });

/**
 * Editors can paste an image URL from any host, but next/image only serves
 * hosts listed in next.config.ts. Those go through next/image; any other URL
 * falls back to a plain <img> instead of throwing at render time.
 */
export function SafeImage(props: Props) {
  const { src, alt, className, sizes, priority } = props;
  if (isOptimizable(src)) {
    return props.fill ? (
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={className} />
    ) : (
      <Image
        src={src}
        alt={alt}
        width={props.width}
        height={props.height}
        sizes={sizes}
        priority={priority}
        className={className}
      />
    );
  }
  return props.fill ? (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      className={`absolute inset-0 h-full w-full ${className ?? ""}`}
    />
  ) : (
    <img src={src} alt={alt} width={props.width} height={props.height} loading={priority ? "eager" : "lazy"} className={className} />
  );
}
