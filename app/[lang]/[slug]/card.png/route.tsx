import { getTransmission, getTransmissions } from "@/lib/content";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { noteCardModel } from "@/lib/og/model";
import { renderSquareCard } from "@/lib/og/render";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

/** Square 1080×1080 "Save as image" card, generated for notes only. */
export function generateStaticParams() {
  return locales.flatMap((lang) => getTransmissions(lang, "note").map((t) => ({ lang, slug: t.slug })));
}

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/[slug]/card.png">) {
  const { lang, slug } = await params;
  const t = isLocale(lang) ? getTransmission(lang, slug) : undefined;
  if (!t || t.type !== "note") return new Response("Not found", { status: 404 });
  return renderSquareCard(noteCardModel(t, getDictionary(t.locale)), site.author);
}
