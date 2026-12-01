import { getSeriesById, getTransmission, getTransmissions } from "@/lib/content";
import { transmissionMarkdown } from "@/lib/feeds";
import { getDictionary, isLocale, locales } from "@/lib/i18n";

export const dynamic = "force-static";
export const dynamicParams = false;

/** Plain Markdown copy of every transmission, for AI assistants and "view as Markdown". */
export function generateStaticParams() {
  return locales.flatMap((lang) => getTransmissions(lang).map((t) => ({ lang, slug: t.slug })));
}

export async function GET(_request: Request, { params }: RouteContext<"/md/[lang]/[slug]">) {
  const { lang, slug } = await params;
  const t = isLocale(lang) ? getTransmission(lang, slug) : undefined;
  if (!t) return new Response("Not found", { status: 404 });
  const series = t.series ? getSeriesById(t.locale, t.series) : undefined;
  return new Response(transmissionMarkdown(t, getDictionary(t.locale), series), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Language": t.locale === "pt" ? "pt-BR" : "en",
    },
  });
}
