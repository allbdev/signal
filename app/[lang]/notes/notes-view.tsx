import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { ImageIcon } from "@/components/icons";
import { Markdown } from "@/components/Markdown";
import { Pager } from "@/components/Pager";
import { RelatedCard } from "@/components/RelatedCard";
import { PageHero } from "@/components/SectionTitle";
import { ShareImageButton } from "@/components/ShareImageButton";
import { getTransmissionByNumber, getTransmissions, type Transmission } from "@/lib/content";
import { notesFeed } from "@/lib/feed";
import { formatDate, formatNumber, getDictionary, interpolate, plural, type Dictionary, type Locale } from "@/lib/i18n";
import { absoluteUrl, routes } from "@/lib/routes";
import { localeAlternates } from "@/lib/seo";
import { noteLinkedInText } from "@/lib/social";
import { collectionJsonLd } from "@/lib/structured-data";

export function NotesView({ locale, page }: { locale: Locale; page: number }) {
  const dict = getDictionary(locale);
  const feed = notesFeed(locale, page);
  const status = interpolate(dict.home.page, { page, total: feed.totalPages });
  return (
    <>
      <Header locale={locale} dict={dict} alternates={localeAlternates((l) => routes.notesPage(l, page))} active="notes" />
      <main>
        {page === 1 && (
          <JsonLd
            data={collectionJsonLd(locale, {
              name: dict.notes.title,
              description: dict.notes.intro,
              path: routes.notes(locale),
              items: getTransmissions(locale, "note"),
              dict,
            })}
          />
        )}
        <PageHero title={dict.notes.title} intro={dict.notes.intro} count={plural(feed.totalItems, dict.notes.count)} />
        <section aria-label={dict.notes.title} className="wrap flex flex-col items-center pb-24 pt-6">
          <div className="flex w-full max-w-[840px] flex-col">
            {feed.items.length === 0 && <p className="text-muted">{dict.notes.empty}</p>}
            {feed.items.map((note, i) => (
              <NoteEntry key={note.slug} note={note} dict={dict} last={i === feed.items.length - 1} />
            ))}
            <div className="mt-10">
              <Pager
                page={page}
                totalPages={feed.totalPages}
                href={(p) => routes.notesPage(locale, p)}
                olderLabel={dict.notes.older}
                newerLabel={dict.notes.newer}
                statusLabel={status}
              />
            </div>
          </div>
        </section>
      </main>
      <Footer dict={dict} />
    </>
  );
}

function NoteEntry({ note, dict, last }: { note: Transmission; dict: Dictionary; last: boolean }) {
  const url = absoluteUrl(routes.transmission(note));
  const related = note.related ? getTransmissionByNumber(note.locale, note.related) : undefined;
  return (
    <article className={`flex flex-wrap gap-x-10 gap-y-4 border-t border-hairline py-10 ${last ? "border-b" : ""}`}>
      <div className="flex flex-[0_0_112px] flex-col gap-2">
        <Link href={routes.transmission(note)} className="big-number text-[3rem] leading-[0.85] hover:text-mint">
          <span aria-hidden="true">{formatNumber(note.number)}</span>
          <span className="sr-only">{interpolate(dict.common.transmission, { number: formatNumber(note.number) })}</span>
        </Link>
        <time dateTime={note.date} className="meta">
          {formatDate(note.date, note.locale)}
        </time>
      </div>
      <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-5">
        <Markdown
          source={note.body}
          dict={dict}
          className="note-body font-display text-[1.65rem] font-medium leading-[1.35] tracking-[-0.015em] text-ink"
        />
        {related && <RelatedCard t={related} dict={dict} />}
        <div className="flex flex-wrap items-center gap-2">
          <CopyButton
            text={noteLinkedInText(note, url)}
            label={dict.notes.copyForLinkedIn}
            copiedLabel={dict.common.copied}
            failedLabel={dict.common.copyFailed}
          />
          <ShareImageButton imageUrl={routes.noteCard(note)} filename={`signal-${note.slug}.png`} shareTitle={url}>
            <ImageIcon />
            {dict.notes.saveAsImage}
          </ShareImageButton>
          <Link href={routes.transmission(note)} className="btn-mini">
            {dict.notes.permalink}
          </Link>
          {note.tags.map((tag) => (
            <span key={tag} className="chip chip-mint py-1.5 normal-case tracking-normal">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
