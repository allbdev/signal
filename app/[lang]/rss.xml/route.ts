import { getTransmissions } from "@/lib/content";
import { buildRss } from "@/lib/feeds";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { renderMarkdownToHtml } from "@/lib/markdown";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/rss.xml">) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });
  const items = await Promise.all(
    getTransmissions(lang).map(async (transmission) => ({
      transmission,
      html: await renderMarkdownToHtml(transmission.body),
    })),
  );
  return new Response(buildRss(lang, getDictionary(lang), items), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
