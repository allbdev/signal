import { getTransmissions } from "@/lib/content";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { markdownResponse } from "@/lib/markdown-response";
import { homeMarkdown } from "@/lib/pages-markdown";
import { routes } from "@/lib/routes";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Markdown twin of the home page: every transmission, newest first. */
export async function GET(_request: Request, { params }: RouteContext<"/md/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });
  return markdownResponse(homeMarkdown(lang, getDictionary(lang), getTransmissions(lang)), lang, routes.home(lang));
}
