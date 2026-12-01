import type { Transmission } from "@/lib/content/types";
import { formatNumber, interpolate, type Dictionary } from "@/lib/i18n";
import { markdownToPlainText } from "@/lib/markdown";
import { site } from "@/lib/site";
import { fitFontSize, truncate } from "@/lib/social";

/** 1200×630 share card for a post, devlog or note (see design/social/og-card.html). */
export interface ShareCardModel {
  label: string;
  title: string;
  titleSize: number;
  byline: string;
  backgroundNumber: string;
}

export function shareCardModel(t: Transmission, dict: Dictionary): ShareCardModel {
  const title = truncate(t.title ?? markdownToPlainText(t.body), 120);
  return {
    label: `${formatNumber(t.number)} · ${dict.types[t.type].toUpperCase()}`,
    title,
    titleSize: fitFontSize(title, [[48, 76], [70, 68], [95, 58]], 50),
    byline: `${site.author} · ${interpolate(dict.common.minRead, { count: t.readingMinutes })}`,
    backgroundNumber: String(t.number),
  };
}

/** 1080×1080 square card for a note or a pull quote (see design/social/note-card.html). */
export interface SquareCardModel {
  number: string;
  chip: string;
  text: string;
  textSize: number;
  quoted: boolean;
}

const squareSteps = [[90, 68], [140, 58], [200, 50], [260, 44]] as const;

export function noteCardModel(t: Transmission, dict: Dictionary): SquareCardModel {
  const text = truncate(markdownToPlainText(t.body).replace(/\n+/g, " "), 300);
  return {
    number: formatNumber(t.number),
    chip: dict.types.note.toUpperCase(),
    text,
    textSize: fitFontSize(text, squareSteps, 38),
    quoted: false,
  };
}

export function quoteCardModel(t: Transmission, quote: string): SquareCardModel {
  const text = truncate(quote, 300);
  return {
    number: formatNumber(t.number),
    chip: t.title ? truncate(t.title, 34).toUpperCase() : "SIGNAL",
    text,
    textSize: fitFontSize(text, squareSteps, 38),
    quoted: true,
  };
}

/** 1200×630 card for listing pages: Home, Posts, Notes, Devlogs, About. */
export const pageCardNames = ["home", "posts", "notes", "devlogs", "about"] as const;
export type PageCardName = (typeof pageCardNames)[number];

export interface PageCardModel {
  title: string;
  subtitle: string;
}

export function pageCardModel(name: PageCardName, dict: Dictionary): PageCardModel {
  switch (name) {
    case "home":
      return { title: "signal", subtitle: truncate(dict.meta.siteDescription, 140) };
    case "posts":
      return { title: `${dict.posts.title}.`, subtitle: truncate(dict.posts.intro, 140) };
    case "notes":
      return { title: `${dict.notes.title}.`, subtitle: truncate(dict.notes.intro, 140) };
    case "devlogs":
      return { title: `${dict.devlogs.title}.`, subtitle: truncate(dict.devlogs.intro, 140) };
    case "about":
      return { title: `${dict.about.headlineStart} ${dict.about.headlineAccent}`, subtitle: dict.about.role };
  }
}
