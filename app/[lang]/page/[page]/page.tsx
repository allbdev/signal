import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, interpolate, isLocale, locales } from "@/lib/i18n";
import { homePageCount } from "@/lib/feed";
import { routes } from "@/lib/routes";
import { localeAlternates, pageMetadata } from "@/lib/seo";
import { HomeView } from "../../home-view";

export const dynamicParams = false;

/** Page 1 lives at /[lang]; these are pages 2..n of the transmissions grid. */
export function generateStaticParams() {
  return locales.flatMap((lang) =>
    Array.from({ length: Math.max(0, homePageCount(lang) - 1) }, (_, i) => ({ lang, page: String(i + 2) })),
  );
}

function parsePage(lang: string, raw: string) {
  if (!isLocale(lang) || !/^\d+$/.test(raw)) return null;
  const page = Number(raw);
  return page >= 2 && page <= homePageCount(lang) ? { locale: lang, page } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/page/[page]">): Promise<Metadata> {
  const { lang, page: raw } = await params;
  const parsed = parsePage(lang, raw);
  if (!parsed) return {};
  const dict = getDictionary(parsed.locale);
  return pageMetadata({
    locale: parsed.locale,
    title: `${dict.home.transmissions} · ${interpolate(dict.home.page, { page: parsed.page, total: homePageCount(parsed.locale) })}`,
    description: dict.meta.siteDescription,
    path: routes.homePage(parsed.locale, parsed.page),
    alternates: localeAlternates((l) => routes.homePage(l, parsed.page)),
    image: routes.pageOgImage(parsed.locale, "home"),
    markdown: routes.pageMarkdown(parsed.locale),
  });
}

export default async function ArchivePage({ params }: PageProps<"/[lang]/page/[page]">) {
  const { lang, page: raw } = await params;
  const parsed = parsePage(lang, raw);
  if (!parsed) notFound();
  return <HomeView locale={parsed.locale} page={parsed.page} />;
}
