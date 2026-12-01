import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { localeAlternates, pageMetadata } from "@/lib/seo";
import { NotesView } from "./notes-view";

export async function generateMetadata({ params }: PageProps<"/[lang]/notes">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({
    locale: lang,
    title: dict.notes.title,
    description: dict.notes.intro,
    path: routes.notes(lang),
    alternates: localeAlternates(routes.notes),
    image: routes.pageOgImage(lang, "notes"),
    markdown: routes.pageMarkdown(lang, "notes"),
  });
}

export default async function NotesPage({ params }: PageProps<"/[lang]/notes">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <NotesView locale={lang} page={1} />;
}
