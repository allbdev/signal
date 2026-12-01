import type { SeriesWithParts, Transmission } from "@/lib/content/types";
import { formatNumber, localeTags, parseIsoDate, type Dictionary, type Locale } from "@/lib/i18n";
import { markdownToPlainText } from "@/lib/markdown";
import { absoluteUrl, routes } from "./routes";
import { site } from "./site";
import { describe, truncate } from "./social";

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Wraps text in CDATA, splitting any `]]>` so the section can't be closed early. */
export function cdata(value: string): string {
  return `<![CDATA[${value.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;
}

/** RFC 822 date for RSS, at midnight UTC of the publish day. */
export function rssDate(iso: string): string {
  return parseIsoDate(iso).toUTCString();
}

export function displayTitle(t: Transmission, dict: Dictionary): string {
  return t.title ?? `${dict.types.note} ${formatNumber(t.number)}: ${truncate(markdownToPlainText(t.body), 70)}`;
}

export interface RssItem {
  transmission: Transmission;
  html: string;
}

export function buildRss(locale: Locale, dict: Dictionary, items: RssItem[]): string {
  const feedUrl = absoluteUrl(routes.rss(locale));
  const homeUrl = absoluteUrl(routes.home(locale));
  const lastBuild = items[0] ? rssDate(items[0].transmission.date) : new Date(0).toUTCString();
  const entries = items.map(({ transmission: t, html }) => {
    const url = absoluteUrl(routes.transmission(t));
    const categories = [dict.types[t.type], ...t.tags].map((c) => `      <category>${escapeXml(c)}</category>`);
    return [
      "    <item>",
      `      <title>${escapeXml(displayTitle(t, dict))}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${rssDate(t.date)}</pubDate>`,
      `      <description>${escapeXml(describe(t, 300))}</description>`,
      `      <content:encoded>${cdata(html)}</content:encoded>`,
      ...categories,
      "    </item>",
    ].join("\n");
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
    "  <channel>",
    `    <title>${escapeXml(dict.feed.title)}</title>`,
    `    <link>${homeUrl}</link>`,
    `    <description>${escapeXml(dict.feed.description)}</description>`,
    `    <language>${localeTags[locale]}</language>`,
    `    <lastBuildDate>${lastBuild}</lastBuildDate>`,
    `    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml"/>`,
    ...entries,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}

/** The Markdown twin of a transmission, served at /md/[lang]/[slug]. */
export function transmissionMarkdown(t: Transmission, dict: Dictionary, series?: SeriesWithParts): string {
  const lines = [`# ${displayTitle(t, dict)}`, ""];
  const meta = [
    `- ${dict.types[t.type]} ${formatNumber(t.number)}`,
    `- ${t.date}`,
    `- ${site.author}`,
    `- ${absoluteUrl(routes.transmission(t))}`,
  ];
  if (series) meta.push(`- ${series.title}, part ${t.part}`);
  if (t.tags.length) meta.push(`- ${t.tags.join(", ")}`);
  lines.push(...meta, "");
  if (t.excerpt && t.title) lines.push(`> ${t.excerpt}`, "");
  if (t.tldr.length) {
    lines.push(`## ${dict.post.keyTakeaways}`, "", ...t.tldr.map((item, i) => `${i + 1}. ${item}`), "");
  }
  lines.push(t.body, "");
  return lines.join("\n");
}

/** /llms.txt: an index of every transmission's Markdown twin, per language. */
export function buildLlmsTxt(byLocale: { locale: Locale; dict: Dictionary; items: Transmission[] }[]): string {
  const en = byLocale.find((l) => l.locale === "en")?.dict ?? byLocale[0].dict;
  const out = [
    "# Signal",
    "",
    `> ${en.meta.siteDescription}`,
    "",
    `Signal is written by ${site.author}, a senior full-stack engineer. Every transmission is available as plain Markdown at the links below. Portfolio: ${site.links.portfolio}`,
    "",
  ];
  for (const { locale, dict, items } of byLocale) {
    out.push(`## ${dict.feed.title}`, "");
    for (const t of items) {
      out.push(`- [${displayTitle(t, dict)}](${absoluteUrl(routes.markdown(t))}): ${describe(t, 160)}`);
    }
    out.push("", `RSS: ${absoluteUrl(routes.rss(locale))}`, "");
  }
  return out.join("\n");
}
