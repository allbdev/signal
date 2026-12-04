import type { Series, SeriesWithParts, Transmission, TransmissionType } from "./types";

/** Newest first. */
export function sortTransmissions(items: Transmission[]): Transmission[] {
  return [...items].sort((a, b) => b.number - a.number);
}

/** Transmissions dated on or before `today` (YYYY-MM-DD). Later dates are scheduled and stay hidden. */
export function published(items: Transmission[], today: string): Transmission[] {
  return items.filter((t) => t.date <= today);
}

/** The calendar date (YYYY-MM-DD) at `now` in `timeZone`. */
export function todayIn(timeZone: string, now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

export function byType(items: Transmission[], type: TransmissionType): Transmission[] {
  return items.filter((t) => t.type === type);
}

/** Throws on duplicate numbers, unknown series, duplicate series parts and dangling `related`. */
export function validateCollection(items: Transmission[], series: Series[]): void {
  const numbers = new Map<number, string>();
  const parts = new Map<string, string>();
  const seriesIds = new Set(series.map((s) => s.id));
  for (const t of items) {
    const seen = numbers.get(t.number);
    if (seen) throw new Error(`[${t.locale}] ${t.slug} reuses number ${t.number} from ${seen}`);
    numbers.set(t.number, t.slug);
    if (t.series) {
      if (!seriesIds.has(t.series)) {
        throw new Error(`[${t.locale}] ${t.slug} references unknown series "${t.series}"`);
      }
      const key = `${t.series}#${t.part}`;
      const other = parts.get(key);
      if (other) throw new Error(`[${t.locale}] ${t.slug} and ${other} are both part ${t.part} of ${t.series}`);
      parts.set(key, t.slug);
    }
  }
  for (const t of items) {
    if (t.related !== undefined && !numbers.has(t.related)) {
      throw new Error(`[${t.locale}] ${t.slug} relates to missing transmission ${t.related}`);
    }
    if (t.related === t.number) throw new Error(`[${t.locale}] ${t.slug} relates to itself`);
  }
}

/** Previous = the next lower number, next = the next higher number, within the given list. */
export function adjacent(items: Transmission[], number: number) {
  const sorted = [...items].sort((a, b) => a.number - b.number);
  const index = sorted.findIndex((t) => t.number === number);
  if (index === -1) return { previous: undefined, next: undefined };
  return { previous: sorted[index - 1], next: sorted[index + 1] };
}

/** Attaches published devlog parts (in part order) to each series, sorted by `order`. */
export function groupSeries(series: Series[], items: Transmission[]): SeriesWithParts[] {
  return [...series]
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
    .map((s) => {
      const parts = items
        .filter((t) => t.type === "devlog" && t.series === s.id)
        .sort((a, b) => (a.part ?? 0) - (b.part ?? 0));
      const updated = parts.map((p) => p.date).sort().at(-1);
      return { ...s, parts, updated };
    });
}

export interface Page<T> {
  items: T[];
  page: number;
  totalPages: number;
  totalItems: number;
}

/** 1-based pagination. Out-of-range pages return no items. Always at least one page. */
export function paginate<T>(items: T[], page: number, perPage: number): Page<T> {
  if (perPage < 1) throw new Error("perPage must be at least 1");
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const valid = Number.isInteger(page) && page >= 1 && page <= totalPages;
  return {
    items: valid ? items.slice((page - 1) * perPage, page * perPage) : [],
    page,
    totalPages,
    totalItems: items.length,
  };
}

/** Distinct tags ordered by how often they are used, then alphabetically. */
export function topTags(items: Transmission[]): string[] {
  const counts = new Map<string, number>();
  for (const t of items) for (const tag of t.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
}
