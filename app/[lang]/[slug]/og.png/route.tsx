import { getTransmission, getTransmissions } from "@/lib/content";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { shareCardModel } from "@/lib/og/model";
import { renderShareCard } from "@/lib/og/render";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => getTransmissions(lang).map((t) => ({ lang, slug: t.slug })));
}

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/[slug]/og.png">) {
  const { lang, slug } = await params;
  const t = isLocale(lang) ? getTransmission(lang, slug) : undefined;
  if (!t) return new Response("Not found", { status: 404 });
  return renderShareCard(shareCardModel(t, getDictionary(t.locale)));
}
