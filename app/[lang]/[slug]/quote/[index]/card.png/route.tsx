import { getTransmission, getTransmissions } from "@/lib/content";
import { isLocale, locales } from "@/lib/i18n";
import { extractPullQuotes } from "@/lib/markdown";
import { quoteCardModel } from "@/lib/og/model";
import { renderSquareCard } from "@/lib/og/render";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

/** One square card per pull quote, for "Share quote as image". */
export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getTransmissions(lang)
      .filter((t) => t.type !== "note")
      .flatMap((t) => extractPullQuotes(t.body).map((_, index) => ({ lang, slug: t.slug, index: String(index) }))),
  );
}

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/[slug]/quote/[index]/card.png">) {
  const { lang, slug, index } = await params;
  const t = isLocale(lang) ? getTransmission(lang, slug) : undefined;
  const quote = t ? extractPullQuotes(t.body)[Number(index)] : undefined;
  if (!t || !quote || !/^\d+$/.test(index)) return new Response("Not found", { status: 404 });
  return renderSquareCard(quoteCardModel(t, quote), site.author);
}
