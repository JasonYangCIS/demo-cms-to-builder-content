export interface FaqListProps {
  heading?: string;
  headingLevel?: "h1" | "h2";
  /** `answer` is HTML from Builder's rich text input. */
  items?: { question?: string; answer?: string }[];
}
