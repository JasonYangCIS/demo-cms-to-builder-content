import { SmartLink } from "@/components/builder/shared/smart-link";
import type { AnnouncementBarProps } from "./announcement-bar.types";

/** Contentful `componentAnnouncementBar`. A looping ticker, rendered above the header on every page. */
export function AnnouncementBar({ message, href }: AnnouncementBarProps) {
  if (!message) return null;
  const text = (
    <span className="px-8 font-mono text-xs uppercase tracking-widest">
      <span className="text-cyan-2">⌁ LIVE</span> {message}
    </span>
  );
  // The message is repeated so the ticker loops seamlessly; the copies are
  // hidden from assistive tech so it is announced once.
  const track = (
    <div className="ticker-track flex w-max whitespace-nowrap">
      <span>{text}</span>
      <span aria-hidden>{text}</span>
      <span aria-hidden>{text}</span>
      <span aria-hidden>{text}</span>
    </div>
  );

  return (
    <div
      role="region"
      aria-label="Announcement"
      className="overflow-hidden border-b border-cyan-2/20 bg-void-0 py-2 text-ink-1"
    >
      {href ? (
        <SmartLink href={href} className="block hover:text-ink-0">
          {track}
        </SmartLink>
      ) : (
        track
      )}
    </div>
  );
}
