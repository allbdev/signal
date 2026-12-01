import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { pageCardModel, pageCardNames, type PageCardName } from "@/lib/og/model";
import { renderPageCard } from "@/lib/og/render";

export const dynamic = "force-static";
export const dynamicParams = false;

/** Share cards for listing pages, served at /[lang]/og/[page].png. */
export function generateStaticParams() {
  return locales.flatMap((lang) => pageCardNames.map((name) => ({ lang, name: `${name}.png` })));
}

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/og/[name]">) {
  const { lang, name } = await params;
  const page = name.replace(/\.png$/, "") as PageCardName;
  if (!isLocale(lang) || !pageCardNames.includes(page)) return new Response("Not found", { status: 404 });
  const dict = getDictionary(lang);
  return renderPageCard(pageCardModel(page, dict), dict.brand.byline);
}
