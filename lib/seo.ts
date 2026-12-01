import type { Metadata } from "next";
import type { Transmission } from "@/lib/content/types";
import { localeTags, locales, ogLocales, otherLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { absoluteUrl, routes } from "./routes";
import { site } from "./site";

export interface Alternates {
  en: string;
  pt: string;
}

/** Same page in every locale, for pages whose path only differs by locale prefix. */
export function localeAlternates(path: (locale: Locale) => string): Alternates {
  return { en: path("en"), pt: path("pt") };
}

/**
 * Links a transmission to its translation (same number). When a translation
 * is missing, the switch falls back to that language's home page.
 */
export function transmissionAlternates(
  t: Pick<Transmission, "locale" | "slug">,
  translation: Pick<Transmission, "locale" | "slug"> | undefined,
): Alternates {
  const other = otherLocale(t.locale);
  const result = { [t.locale]: routes.transmission(t) } as Partial<Alternates>;
  result[other] = translation ? routes.transmission(translation) : routes.home(other);
  return result as Alternates;
}

interface PageMetaInput {
  locale: Locale;
  title?: string;
  description: string;
  path: string;
  alternates: Alternates;
  image: string;
  /** Whether the alternate in the other locale is a real translation (adds hreflang). */
  translated?: boolean;
  article?: { publishedTime: string; tags: string[] };
  /** Path of the page's Markdown twin, advertised as `<link rel="alternate" type="text/markdown">`. */
  markdown?: string;
}

export function pageMetadata(input: PageMetaInput): Metadata {
  const { locale, title, description, path, alternates, image, translated = true, article, markdown } = input;
  const languages: Record<string, string> = {};
  if (translated) {
    for (const l of locales) languages[localeTags[l]] = alternates[l];
    languages["x-default"] = alternates.en;
  }
  const images = [{ url: image, width: 1200, height: 630, alt: title ?? site.name }];
  return {
    ...(title ? { title } : {}),
    description,
    // Page-level `alternates` replaces the layout's, so the RSS link is repeated here.
    alternates: {
      canonical: path,
      languages,
      types: {
        "application/rss+xml": [{ url: routes.rss(locale), title: getDictionary(locale).feed.title }],
        ...(markdown ? { "text/markdown": markdown } : {}),
      },
    },
    openGraph: {
      type: article ? "article" : "website",
      siteName: site.name,
      url: absoluteUrl(path),
      title: title ?? site.name,
      description,
      locale: ogLocales[locale],
      images,
      ...(article ? { publishedTime: article.publishedTime, authors: [site.author], tags: article.tags } : {}),
    },
    twitter: { card: "summary_large_image", title: title ?? site.name, description, images: [image] },
  };
}
