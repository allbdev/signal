import type { Transmission } from "@/lib/content/types";
import { localeTags, type Dictionary, type Locale } from "@/lib/i18n";
import { displayTitle } from "./feeds";
import { absoluteUrl, routes } from "./routes";
import { site } from "./site";
import { describe, truncate } from "./social";

type JsonLd = Record<string, unknown>;

const authorId = `${site.url}/#author`;
const websiteId = `${site.url}/#website`;
const blogId = (locale: Locale) => `${absoluteUrl(routes.home(locale))}#blog`;

/**
 * JSON for a `<script type="application/ld+json">`. `<`, `>` and `&` are escaped so
 * content can never close the script element early.
 */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

export function person(dict: Dictionary): JsonLd {
  return {
    "@type": "Person",
    "@id": authorId,
    name: site.author,
    url: site.links.portfolio,
    jobTitle: dict.about.role,
    sameAs: [site.links.linkedin, site.links.github, site.links.portfolio],
  };
}

/** Home page: the site, the blog in this language, and its author. */
export function websiteJsonLd(locale: Locale, dict: Dictionary): JsonLd {
  const url = absoluteUrl(routes.home(locale));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,
        description: dict.meta.siteDescription,
        inLanguage: ["en", "pt-BR"],
        publisher: { "@id": authorId },
      },
      {
        "@type": "Blog",
        "@id": blogId(locale),
        url,
        name: dict.feed.title,
        description: dict.feed.description,
        inLanguage: localeTags[locale],
        isPartOf: { "@id": websiteId },
        author: { "@id": authorId },
        publisher: { "@id": authorId },
      },
      person(dict),
    ],
  };
}

/** Posts, notes and devlogs listings: a collection page that lists every item's URL. */
export function collectionJsonLd(
  locale: Locale,
  input: { name: string; description: string; path: string; items: Transmission[]; dict: Dictionary },
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: absoluteUrl(input.path),
    name: input.name,
    description: input.description,
    inLanguage: localeTags[locale],
    isPartOf: { "@id": blogId(locale) },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: input.items.length,
      itemListElement: input.items.map((t, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(routes.transmission(t)),
        name: displayTitle(t, input.dict),
      })),
    },
  };
}

export function profileJsonLd(locale: Locale, dict: Dictionary): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl(routes.about(locale)),
    name: dict.about.title,
    inLanguage: localeTags[locale],
    isPartOf: { "@id": websiteId },
    mainEntity: { ...person(dict), description: dict.about.why[0], knowsLanguage: ["pt-BR", "en"] },
  };
}

const sectionOf = { post: routes.posts, note: routes.notes, devlog: routes.devlogs } as const;
const sectionName = (t: Transmission, dict: Dictionary) =>
  ({ post: dict.posts.title, note: dict.notes.title, devlog: dict.devlogs.title })[t.type];

/** A transmission: the article itself plus its breadcrumb trail (home › section › title). */
export function transmissionJsonLd(t: Transmission, dict: Dictionary): JsonLd {
  const url = absoluteUrl(routes.transmission(t));
  const headline = truncate(displayTitle(t, dict), 110);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline,
        description: describe(t),
        datePublished: t.date,
        dateModified: t.date,
        inLanguage: localeTags[t.locale],
        image: absoluteUrl(routes.ogImage(t)),
        articleSection: dict.types[t.type],
        keywords: t.tags,
        author: person(dict),
        publisher: { "@id": authorId },
        isPartOf: { "@id": blogId(t.locale) },
        encoding: { "@type": "MediaObject", encodingFormat: "text/markdown", contentUrl: absoluteUrl(routes.markdown(t)) },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: absoluteUrl(routes.home(t.locale)) },
          { "@type": "ListItem", position: 2, name: sectionName(t, dict), item: absoluteUrl(sectionOf[t.type](t.locale)) },
          { "@type": "ListItem", position: 3, name: headline, item: url },
        ],
      },
    ],
  };
}
