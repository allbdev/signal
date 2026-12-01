import type { MetadataRoute } from "next";
import type { Transmission } from "@/lib/content/types";
import { localeTags, locales, type Locale } from "@/lib/i18n/config";
import { absoluteUrl, routes } from "./routes";

type Entry = MetadataRoute.Sitemap[number];

const staticPages = [routes.home, routes.posts, routes.notes, routes.devlogs, routes.about];

function languages(paths: Partial<Record<Locale, string>>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(paths).map(([locale, path]) => [localeTags[locale as Locale], absoluteUrl(path!)]),
  );
}

/** Every page in every language, with hreflang alternates linking translations. */
export function buildSitemap(byLocale: Record<Locale, Transmission[]>): MetadataRoute.Sitemap {
  const entries: Entry[] = [];
  for (const page of staticPages) {
    const paths = Object.fromEntries(locales.map((l) => [l, page(l)]));
    for (const locale of locales) {
      entries.push({ url: absoluteUrl(page(locale)), alternates: { languages: languages(paths) } });
    }
  }
  for (const locale of locales) {
    for (const t of byLocale[locale]) {
      const paths: Partial<Record<Locale, string>> = {};
      for (const other of locales) {
        const match = byLocale[other].find((x) => x.number === t.number);
        if (match) paths[other] = routes.transmission(match);
      }
      entries.push({
        url: absoluteUrl(routes.transmission(t)),
        lastModified: t.date,
        alternates: { languages: languages(paths) },
      });
    }
  }
  return entries;
}
