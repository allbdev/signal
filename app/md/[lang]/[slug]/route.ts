import { getSeries, getSeriesById, getTransmission, getTransmissions } from "@/lib/content";
import { transmissionMarkdown } from "@/lib/feeds";
import { getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { markdownResponse } from "@/lib/markdown-response";
import {
  aboutMarkdown,
  devlogsMarkdown,
  isMarkdownPage,
  listingMarkdown,
  markdownPages,
  type MarkdownPage,
} from "@/lib/pages-markdown";

export const dynamic = "force-static";
export const dynamicParams = false;

/** Plain Markdown copy of every transmission and listing page, for AI assistants and "view as Markdown". */
export function generateStaticParams() {
  return locales.flatMap((lang) => [
    ...getTransmissions(lang).map((t) => ({ lang, slug: t.slug })),
    ...markdownPages.map((slug) => ({ lang, slug })),
  ]);
}

function pageMarkdown(locale: Locale, page: MarkdownPage): string {
  const dict = getDictionary(locale);
  switch (page) {
    case "posts":
    case "notes":
      return listingMarkdown(locale, dict, page, getTransmissions(locale, page === "posts" ? "post" : "note"));
    case "devlogs":
      return devlogsMarkdown(locale, dict, getSeries(locale));
    case "about":
      return aboutMarkdown(locale, dict);
  }
}

export async function GET(_request: Request, { params }: RouteContext<"/md/[lang]/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });
  if (isMarkdownPage(slug)) return markdownResponse(pageMarkdown(lang, slug), lang, routes[slug](lang));
  const t = getTransmission(lang, slug);
  if (!t) return new Response("Not found", { status: 404 });
  const series = t.series ? getSeriesById(t.locale, t.series) : undefined;
  return markdownResponse(transmissionMarkdown(t, getDictionary(t.locale), series), t.locale, routes.transmission(t));
}
