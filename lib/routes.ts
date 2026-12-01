import type { Locale } from "@/lib/i18n/config";
import { site } from "./site";

type Slugged = { locale: Locale; slug: string };

export const routes = {
  home: (locale: Locale) => `/${locale}`,
  homePage: (locale: Locale, page: number) => (page <= 1 ? `/${locale}` : `/${locale}/page/${page}`),
  posts: (locale: Locale) => `/${locale}/posts`,
  notes: (locale: Locale) => `/${locale}/notes`,
  notesPage: (locale: Locale, page: number) => (page <= 1 ? `/${locale}/notes` : `/${locale}/notes/page/${page}`),
  devlogs: (locale: Locale) => `/${locale}/devlogs`,
  about: (locale: Locale) => `/${locale}/about`,
  rss: (locale: Locale) => `/${locale}/rss.xml`,
  transmission: (t: Slugged) => `/${t.locale}/${t.slug}`,
  markdown: (t: Slugged) => `/md/${t.locale}/${t.slug}`,
  /** Markdown twin of the home page (no page) or of a listing page like `posts`. */
  pageMarkdown: (locale: Locale, page?: string) => (page ? `/md/${locale}/${page}` : `/md/${locale}`),
  ogImage: (t: Slugged) => `/${t.locale}/${t.slug}/og.png`,
  noteCard: (t: Slugged) => `/${t.locale}/${t.slug}/card.png`,
  quoteCard: (t: Slugged, index: number) => `/${t.locale}/${t.slug}/quote/${index}/card.png`,
  pageOgImage: (locale: Locale, page: string) => `/${locale}/og/${page}.png`,
};

/** Turns a site path into an absolute URL on the production domain. */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}
