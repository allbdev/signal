import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, interpolate, isLocale, locales } from "@/lib/i18n";
import { notesFeed } from "@/lib/feed";
import { routes } from "@/lib/routes";
import { localeAlternates, pageMetadata } from "@/lib/seo";
import { NotesView } from "../../notes-view";

export const dynamicParams = false;

const pageCount = (lang: "en" | "pt") => notesFeed(lang, 1).totalPages;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    Array.from({ length: Math.max(0, pageCount(lang) - 1) }, (_, i) => ({ lang, page: String(i + 2) })),
  );
}

function parsePage(lang: string, raw: string) {
  if (!isLocale(lang) || !/^\d+$/.test(raw)) return null;
  const page = Number(raw);
  return page >= 2 && page <= pageCount(lang) ? { locale: lang, page } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/notes/page/[page]">): Promise<Metadata> {
  const { lang, page: raw } = await params;
  const parsed = parsePage(lang, raw);
  if (!parsed) return {};
  const dict = getDictionary(parsed.locale);
  return pageMetadata({
    locale: parsed.locale,
    title: `${dict.notes.title} · ${interpolate(dict.home.page, { page: parsed.page, total: pageCount(parsed.locale) })}`,
    description: dict.notes.intro,
    path: routes.notesPage(parsed.locale, parsed.page),
    alternates: localeAlternates((l) => routes.notesPage(l, parsed.page)),
    image: routes.pageOgImage(parsed.locale, "notes"),
    markdown: routes.pageMarkdown(parsed.locale, "notes"),
  });
}

export default async function NotesArchivePage({ params }: PageProps<"/[lang]/notes/page/[page]">) {
  const { lang, page: raw } = await params;
  const parsed = parsePage(lang, raw);
  if (!parsed) notFound();
  return <NotesView locale={parsed.locale} page={parsed.page} />;
}
