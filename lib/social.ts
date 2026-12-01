import type { Transmission } from "@/lib/content/types";
import { markdownToPlainText } from "@/lib/markdown";

/** LinkedIn's share dialog for a URL; LinkedIn reads the title and image from OpenGraph tags. */
export function linkedInShareUrl(url: string): string {
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
}

/** Text copied by "Copy for LinkedIn" on a note: the note itself, then its permalink. */
export function noteLinkedInText(note: Pick<Transmission, "body">, url: string): string {
  return `${markdownToPlainText(note.body)}\n\n${url}`;
}

/**
 * Text copied by "Copy as LinkedIn post": the `linkedin` frontmatter, or the
 * title and excerpt when it is missing, then the post URL.
 */
export function postLinkedInText(t: Pick<Transmission, "linkedin" | "title" | "excerpt">, url: string): string {
  const text = t.linkedin?.trim() || [t.title, t.excerpt].filter(Boolean).join("\n\n");
  return `${text}\n\n${url}`;
}

/** Shortens text on a word boundary and adds an ellipsis. */
export function truncate(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:–-]+$/, "")}…`;
}

/** Picks a font size for card text: the longer the text, the smaller the type. */
export function fitFontSize(text: string, steps: readonly (readonly [maxChars: number, size: number])[], min: number): number {
  const length = text.length;
  for (const [maxChars, size] of steps) if (length <= maxChars) return size;
  return min;
}

/** A short description for meta tags: the excerpt, or the start of the body for notes. */
export function describe(t: Pick<Transmission, "excerpt" | "body">, max = 180): string {
  return truncate(t.excerpt ?? markdownToPlainText(t.body), max);
}
