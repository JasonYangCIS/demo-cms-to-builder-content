/**
 * Links come from CMS content, so only a small set of targets is allowed:
 * site paths, #anchors, and http(s)/mailto/tel URLs. Anything else
 * (javascript:, data:, vbscript:, protocol-relative //host, …) is unsafe.
 */
const ABSOLUTE = /^(https?:|mailto:|tel:)/i;

export function isSafeHref(href: unknown): href is string {
  if (typeof href !== "string") return false;
  const h = href.trim();
  if (h.length === 0 || h.length > 2048) return false;
  // Control characters can hide a scheme (e.g. "java\tscript:").
  if (/[\u0000-\u001f\u007f]/.test(h)) return false;
  if (h.startsWith("//")) return false;
  if (h.startsWith("/") || h.startsWith("#")) return true;
  return ABSOLUTE.test(h);
}

export const isExternalHref = (href: string): boolean => /^https?:\/\//i.test(href);
