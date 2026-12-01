import type { Locale } from "@/lib/i18n/config";

export const transmissionTypes = ["post", "note", "devlog"] as const;
export type TransmissionType = (typeof transmissionTypes)[number];

export const seriesStatuses = ["in-development", "shipped", "paused"] as const;
export type SeriesStatus = (typeof seriesStatuses)[number];

export interface Transmission {
  locale: Locale;
  number: number;
  /** Filename without extension, e.g. `014-shipping-a-saas-solo`. Used in URLs. */
  slug: string;
  type: TransmissionType;
  /** Notes have no title; this is undefined for them. */
  title?: string;
  date: string;
  excerpt?: string;
  tldr: string[];
  linkedin?: string;
  cover?: string;
  coverAlt?: string;
  tags: string[];
  series?: string;
  part?: number;
  /** Number of a related transmission, rendered as a linked card. */
  related?: number;
  draft: boolean;
  /** Markdown body without frontmatter. */
  body: string;
  readingMinutes: number;
}

export interface Series {
  locale: Locale;
  id: string;
  title: string;
  status: SeriesStatus;
  description: string;
  cover?: string;
  coverAlt?: string;
  /** Teaser title shown on the outlined "next part" card. */
  nextPart?: string;
  /** Sort order on the devlogs page, lowest first. */
  order: number;
}

export interface SeriesWithParts extends Series {
  parts: Transmission[];
  updated?: string;
}
