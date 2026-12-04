import fs from "node:fs";
import path from "node:path";
import { locales, type Locale } from "@/lib/i18n/config";
import { site } from "@/lib/site";
import { adjacent, byType, groupSeries, published, sortTransmissions, todayIn, validateCollection } from "./collection";
import { parseSeries, parseTransmission } from "./parse";
import type { Series, SeriesWithParts, Transmission, TransmissionType } from "./types";

export const CONTENT_DIR = path.join(process.cwd(), "content");

// Content is only read while prerendering, so it must not be traced into the
// server bundle. The ignore hints stop Turbopack from tracing the whole repo.
const join = (...parts: string[]) => path.join(/*turbopackIgnore: true*/ ...parts);

/**
 * The date a transmission must have reached to be built, or `null` to build everything.
 * `next dev` shows scheduled (future-dated) transmissions; builds only include those dated today or earlier
 * in `site.timeZone`, so a scheduled one appears with the first build on its date.
 */
export function publishCutoff(): string | null {
  return process.env.NODE_ENV === "development" ? null : todayIn(site.timeZone);
}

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

/** Every transmission on disk, scheduled ones included, validated together. */
function readLocale(locale: Locale, dir: string): LocaleContent {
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
  const content = { transmissions: sortTransmissions(all), series };
  if (dir === CONTENT_DIR) cache.set(locale, content);
  return content;
}

/** Transmissions dated on or before `cutoff` (all of them when it is `null`), newest first, plus series. */
export function loadLocale(locale: Locale, dir = CONTENT_DIR, cutoff: string | null = publishCutoff()): LocaleContent {
  const { transmissions, series } = readLocale(locale, dir);
  return { transmissions: cutoff === null ? transmissions : published(transmissions, cutoff), series };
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
