import { getTransmissions, paginate } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import { site } from "./site";

/** Home shows the latest transmission as the hero; the grid pages through the rest. */
export function homeFeed(locale: Locale, page: number) {
  const [latest, ...rest] = getTransmissions(locale);
  return { latest, total: rest.length + (latest ? 1 : 0), grid: paginate(rest, page, site.perPage) };
}

export function homePageCount(locale: Locale): number {
  return homeFeed(locale, 1).grid.totalPages;
}

export function notesFeed(locale: Locale, page: number) {
  return paginate(getTransmissions(locale, "note"), page, site.notesPerPage);
}
