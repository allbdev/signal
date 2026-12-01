import type { Metadata } from "next";
import { getDictionary, isLocale } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { localeAlternates, pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { HomeView } from "./home-view";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({
    locale: lang,
    description: dict.meta.siteDescription,
    path: routes.home(lang),
    alternates: localeAlternates(routes.home),
    image: routes.pageOgImage(lang, "home"),
    markdown: routes.pageMarkdown(lang),
  });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <HomeView locale={lang} page={1} />;
}
