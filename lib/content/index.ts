import fs from "node:fs";
import path from "node:path";
import { locales, type Locale } from "@/lib/i18n/config";
import { adjacent, byType, groupSeries, sortTransmissions, validateCollection, withoutDrafts } from "./collection";
import { parseSeries, parseTransmission } from "./parse";
import type { Series, SeriesWithParts, Transmission, TransmissionType } from "./types";

export const CONTENT_DIR = path.join(process.cwd(), "content");

// Content is only read while prerendering, so it must not be traced into the
// server bundle. The ignore hints stop Turbopack from tracing the whole repo.
const join = (...parts: string[]) => path.join(/*turbopackIgnore: true*/ ...parts);

/** Drafts are visible in `next dev` and hidden in production builds. */
const includeDrafts = process.env.NODE_ENV === "development";

interface LocaleContent {
  transmissions: Transmission[];
  series: Series[];
}

const cache = new Map<Locale, LocaleContent>();

function readMarkdownFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name)
    .sort();
}

export function loadLocale(locale: Locale, dir = CONTENT_DIR): LocaleContent {
  const cached = dir === CONTENT_DIR ? cache.get(locale) : undefined;
  if (cached) return cached;
  const localeDir = join(dir, locale);
  const seriesDir = join(localeDir, "series");
  const series = readMarkdownFiles(seriesDir).map((file) =>
    parseSeries(fs.readFileSync(join(seriesDir, file), "utf8"), file, locale),
  );
  const all = readMarkdownFiles(localeDir).map((file) =>
    parseTransmission(fs.readFileSync(join(localeDir, file), "utf8"), file, locale),
  );
  validateCollection(all, series);
  const transmissions = sortTransmissions(includeDrafts ? all : withoutDrafts(all));
  const content = { transmissions, series };
  if (dir === CONTENT_DIR) cache.set(locale, content);
  return content;
}

export function getTransmissions(locale: Locale, type?: TransmissionType): Transmission[] {
  const all = loadLocale(locale).transmissions;
  return type ? byType(all, type) : all;
}

export function getTransmission(locale: Locale, slug: string): Transmission | undefined {
  return getTransmissions(locale).find((t) => t.slug === slug);
}

export function getTransmissionByNumber(locale: Locale, number: number): Transmission | undefined {
  return getTransmissions(locale).find((t) => t.number === number);
}

/** The same transmission in another language, linked by number. */
export function getTranslation(t: Transmission, locale: Locale): Transmission | undefined {
  return getTransmissionByNumber(locale, t.number);
}

export function getAdjacent(t: Transmission) {
  return adjacent(getTransmissions(t.locale), t.number);
}

export function getSeries(locale: Locale): SeriesWithParts[] {
  const { series, transmissions } = loadLocale(locale);
  return groupSeries(series, transmissions);
}

export function getSeriesById(locale: Locale, id: string): SeriesWithParts | undefined {
  return getSeries(locale).find((s) => s.id === id);
}

/** Highest number across every locale, so "#015 is on its way" is right in both languages. */
export function latestNumber(): number {
  return Math.max(0, ...locales.flatMap((l) => getTransmissions(l).map((t) => t.number)));
}

export type { Series, SeriesWithParts, Transmission, TransmissionType } from "./types";
export { paginate } from "./collection";
