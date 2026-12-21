import Link from "next/link";
import type { ComponentProps } from "react";
import { isExternalHref, isSafeHref } from "@/lib/links";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

/**
 * Internal paths use next/link; absolute/mailto/tel URLs use a plain anchor.
 * An unsafe href (e.g. javascript: from CMS content) renders as plain text.
 */
export function SmartLink({ href, children, className, ...rest }: Props) {
  if (!isSafeHref(href)) return <span className={className}>{children}</span>;
  const target = href.trim();

  if (target.startsWith("/")) {
    return (
      <Link href={target} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={target}
      className={className}
      {...(isExternalHref(target) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
