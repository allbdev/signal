import type { SeriesWithParts, Transmission } from "@/lib/content/types";
import { formatNumber, interpolate, otherLocale, plural, type Dictionary, type Locale } from "@/lib/i18n";
import { displayTitle } from "./feeds";
import { absoluteUrl, routes } from "./routes";
import { site } from "./site";
import { describe } from "./social";

/** Listing pages that have a Markdown twin next to the transmissions, at /md/[lang]/[page]. */
export const markdownPages = ["posts", "notes", "devlogs", "about"] as const;
export type MarkdownPage = (typeof markdownPages)[number];

export function isMarkdownPage(value: string): value is MarkdownPage {
  return (markdownPages as readonly string[]).includes(value);
}

const languageNames: Record<Locale, string> = { en: "English", pt: "Português" };

/** Shared header: title, summary, and where the HTML page and its translation live. */
function header(title: string, summary: string, locale: Locale, htmlPath: string, translationPath: string): string[] {
  const other = otherLocale(locale);
  return [
    `# ${title}`,
    "",
    `> ${summary}`,
    "",
    `- ${site.author}`,
    `- HTML: ${absoluteUrl(htmlPath)}`,
    `- ${languageNames[other]}: ${absoluteUrl(translationPath)}`,
    "",
  ];
}

function itemMeta(t: Transmission, dict: Dictionary): string {
  const parts = [dict.types[t.type], t.date, interpolate(dict.common.min, { count: t.readingMinutes })];
  if (t.tags.length) parts.push(t.tags.join(", "));
  return parts.join(" · ");
}

/** One transmission in a list: linked title (to its Markdown twin), meta line and summary. */
function item(t: Transmission, dict: Dictionary, fullBody = false): string[] {
  return [
    `## [${formatNumber(t.number)} · ${displayTitle(t, dict)}](${absoluteUrl(routes.markdown(t))})`,
    "",
    itemMeta(t, dict),
    "",
    fullBody ? t.body.trim() : describe(t, 280),
    "",
  ];
}

export function homeMarkdown(locale: Locale, dict: Dictionary, items: Transmission[]): string {
  const other = otherLocale(locale);
  const out = header(dict.meta.homeTitle, dict.meta.siteDescription, locale, routes.home(locale), routes.home(other));
  out.push(
    `${dict.home.tuneInBody}`,
    "",
    `- ${dict.posts.title}: ${absoluteUrl(routes.pageMarkdown(locale, "posts"))}`,
    `- ${dict.notes.title}: ${absoluteUrl(routes.pageMarkdown(locale, "notes"))}`,
    `- ${dict.devlogs.title}: ${absoluteUrl(routes.pageMarkdown(locale, "devlogs"))}`,
    `- ${dict.about.title}: ${absoluteUrl(routes.pageMarkdown(locale, "about"))}`,
    `- RSS: ${absoluteUrl(routes.rss(locale))}`,
    "",
    `# ${dict.home.transmissions} (${plural(items.length, dict.home.total)})`,
    "",
  );
  for (const t of items) out.push(...item(t, dict));
  return out.join("\n");
}

/** Posts or notes: every item on one page (notes in full, they are short). */
export function listingMarkdown(
  locale: Locale,
  dict: Dictionary,
  page: "posts" | "notes",
  items: Transmission[],
): string {
  const path = page === "posts" ? routes.posts : routes.notes;
  const out = header(dict[page].title, dict[page].intro, locale, path(locale), path(otherLocale(locale)));
  if (!items.length) out.push(dict[page].empty, "");
  for (const t of items) out.push(...item(t, dict, page === "notes"));
  return out.join("\n");
}

export function devlogsMarkdown(locale: Locale, dict: Dictionary, series: SeriesWithParts[]): string {
  const out = header(dict.devlogs.title, dict.devlogs.intro, locale, routes.devlogs(locale), routes.devlogs(otherLocale(locale)));
  if (!series.length) out.push(dict.devlogs.empty, "");
  for (const s of series) {
    out.push(`## ${s.title} (${dict.devlogs.status[s.status]})`, "", s.description, "");
    for (const t of s.parts) {
      const label = interpolate(dict.devlogs.part, { part: t.part ?? t.number });
      out.push(`- [${label}: ${displayTitle(t, dict)}](${absoluteUrl(routes.markdown(t))}) · ${t.date}`);
    }
    if (s.nextPart) out.push(`- ${dict.devlogs.next}: ${s.nextPart}`);
    out.push("");
  }
  return out.join("\n");
}

export function aboutMarkdown(locale: Locale, dict: Dictionary): string {
  const a = dict.about;
  const out = header(
    `${a.headlineStart} ${a.headlineAccent}`,
    `${a.role} · ${a.location} · ${a.available}`,
    locale,
    routes.about(locale),
    routes.about(otherLocale(locale)),
  );
  out.push(`## ${a.whyTitle}`, "", ...a.why.flatMap((p) => [p, ""]));
  out.push(...a.facts.map((f) => `- **${f.label}:** ${f.value}`), "");
  out.push(`## ${a.findTitle}`, "");
  for (const type of ["post", "note", "devlog"] as const) {
    out.push(`- **${dict.types[type]} · ${a.find[type].title}:** ${a.find[type].body}`);
  }
  out.push("", `## ${a.madeTitle}`, "", a.madeBody, "", `## ${a.sayHi}`, "");
  out.push(
    `- LinkedIn: ${site.links.linkedin}`,
    `- GitHub: ${site.links.github}`,
    `- ${a.email}: ${site.links.email.replace(/^mailto:/, "")}`,
    `- ${a.portfolio}: ${site.links.portfolio}`,
    `- RSS: ${absoluteUrl(routes.rss(locale))}`,
    "",
  );
  return out.join("\n");
}
