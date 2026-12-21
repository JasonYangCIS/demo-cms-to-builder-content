import { notFound } from "next/navigation";

// Target of the proxy.ts rewrite for paths with no Builder entry. Calling
// notFound() while prerendering lets the response carry a real 404 status.
export default function BuilderNotFound() {
  notFound();
}
