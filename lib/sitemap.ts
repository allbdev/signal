import type { MetadataRoute } from "next";
import { paginate } from "@/lib/content/collection";
import type { Transmission, TransmissionType } from "@/lib/content/types";
import { localeTags, locales, type Locale } from "@/lib/i18n/config";
import { absoluteUrl, routes } from "./routes";
import { site } from "./site";

type Entry = MetadataRoute.Sitemap[number];
type Items = Record<Locale, Transmission[]>;

/** hreflang alternates for each existing translation, with English as x-default when it exists. */
function languages(paths: Partial<Record<Locale, string>>): Record<string, string> {
  const result: Record<string, string> = Object.fromEntries(
    Object.entries(paths).map(([locale, path]) => [localeTags[locale as Locale], absoluteUrl(path!)]),
  );
  if (paths.en) result["x-default"] = absoluteUrl(paths.en);
  return result;
}

/** Newest date among the items (all of them, or one type); items are sorted newest first. */
function newest(items: Transmission[], type?: TransmissionType): string | undefined {
  return (type ? items.filter((t) => t.type === type) : items)[0]?.date;
}

/** Listing pages, keyed by route, with the content that decides their last change. */
const listings: { path: (l: Locale) => string; type?: TransmissionType }[] = [
  { path: routes.home },
  { path: routes.posts, type: "post" },
  { path: routes.notes, type: "note" },
  { path: routes.devlogs, type: "devlog" },
  { path: routes.about },
];

/** Page numbers 2..n of a paginated listing (page 1 is the listing itself). */
function extraPages(count: number, perPage: number): number[] {
  const { totalPages } = paginate(Array.from({ length: count }), 1, perPage);
  return Array.from({ length: totalPages - 1 }, (_, i) => i + 2);
}

/** Every page in every language, with hreflang alternates linking translations. */
export function buildSitemap(byLocale: Items): MetadataRoute.Sitemap {
  const entries: Entry[] = [];
  const add = (path: string, alternates: Partial<Record<Locale, string>>, extra: Partial<Entry> = {}) =>
    entries.push({ url: absoluteUrl(path), ...extra, alternates: { languages: languages(alternates) } });

  for (const { path, type } of listings) {
    const paths = Object.fromEntries(locales.map((l) => [l, path(l)]));
    for (const locale of locales) {
      const lastModified = newest(byLocale[locale], type);
      add(path(locale), paths, lastModified ? { lastModified } : {});
    }
  }

  for (const locale of locales) {
    const items = byLocale[locale];
    // The home grid pages through everything but the latest (shown as the hero).
    for (const page of extraPages(Math.max(0, items.length - 1), site.perPage)) {
      add(routes.homePage(locale, page), { [locale]: routes.homePage(locale, page) });
    }
    for (const page of extraPages(items.filter((t) => t.type === "note").length, site.notesPerPage)) {
      add(routes.notesPage(locale, page), { [locale]: routes.notesPage(locale, page) });
    }
  }

  for (const locale of locales) {
    for (const t of byLocale[locale]) {
      const paths: Partial<Record<Locale, string>> = {};
      for (const other of locales) {
        const match = byLocale[other].find((x) => x.number === t.number);
        if (match) paths[other] = routes.transmission(match);
      }
      const images = [absoluteUrl(routes.ogImage(t)), ...(t.cover ? [absoluteUrl(t.cover)] : [])];
      add(routes.transmission(t), paths, { lastModified: t.date, images });
    }
  }
  return entries;
}
