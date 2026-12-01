import { defaultLocale, locales, type Locale } from "./config";

interface WeightedTag {
  tag: string;
  q: number;
  index: number;
}

/** Parses an Accept-Language header into tags ordered by preference. */
export function parseAcceptLanguage(header: string | null | undefined): string[] {
  if (!header) return [];
  const tags: WeightedTag[] = [];
  header.split(",").forEach((part, index) => {
    const [rawTag, ...params] = part.trim().split(";");
    const tag = rawTag?.trim().toLowerCase();
    if (!tag) return;
    let q = 1;
    for (const param of params) {
      const [key, value] = param.trim().split("=");
      if (key === "q") {
        const parsed = Number(value);
        q = Number.isFinite(parsed) ? parsed : 0;
      }
    }
    if (q > 0) tags.push({ tag, q, index });
  });
  return tags
    .sort((a, b) => b.q - a.q || a.index - b.index)
    .map(({ tag }) => tag);
}

/**
 * Picks the best supported locale for an Accept-Language header.
 * Matches on the primary language subtag, so `pt-PT` and `pt-BR` both map to `pt`.
 */
export function negotiateLocale(header: string | null | undefined): Locale {
  for (const tag of parseAcceptLanguage(header)) {
    if (tag === "*") return defaultLocale;
    const primary = tag.split("-")[0];
    const match = locales.find((locale) => locale === primary);
    if (match) return match;
  }
  return defaultLocale;
}

/** Returns the locale prefix of a pathname, or null when there is none. */
export function localeFromPathname(pathname: string): Locale | null {
  const first = pathname.split("/")[1];
  return locales.find((locale) => locale === first) ?? null;
}
