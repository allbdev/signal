import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdjacentNav } from "@/components/AdjacentNav";
import { TypeChip } from "@/components/Chip";
import { CopyButton } from "@/components/CopyButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { ImageIcon } from "@/components/icons";
import { KeyTakeaways } from "@/components/KeyTakeaways";
import { Markdown } from "@/components/Markdown";
import { RelatedCard } from "@/components/RelatedCard";
import { ShareImageButton } from "@/components/ShareImageButton";
import { SharePanel } from "@/components/SharePanel";
import {
  getAdjacent,
  getSeriesById,
  getTransmission,
  getTransmissionByNumber,
  getTransmissions,
  getTranslation,
  latestNumber,
  type Transmission,
} from "@/lib/content";
import { formatDate, formatNumber, getDictionary, interpolate, isLocale, locales, otherLocale, type Dictionary } from "@/lib/i18n";
import { absoluteUrl, routes } from "@/lib/routes";
import { pageMetadata, transmissionAlternates } from "@/lib/seo";
import { describe, noteLinkedInText, postLinkedInText, truncate } from "@/lib/social";
import { markdownToPlainText } from "@/lib/markdown";
import { transmissionJsonLd } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => getTransmissions(lang).map((t) => ({ lang, slug: t.slug })));
}

function resolve(lang: string, slug: string) {
  if (!isLocale(lang)) return undefined;
  return getTransmission(lang, slug);
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const t = resolve(lang, slug);
  if (!t) return {};
  const dict = getDictionary(t.locale);
  const translation = getTranslation(t, otherLocale(t.locale));
  const title =
    t.title ?? `${dict.types.note} ${formatNumber(t.number)}: ${truncate(markdownToPlainText(t.body), 60)}`;
  return pageMetadata({
    locale: t.locale,
    title,
    description: describe(t),
    path: routes.transmission(t),
    alternates: transmissionAlternates(t, translation),
    translated: Boolean(translation),
    image: routes.ogImage(t),
    article: { publishedTime: t.date, tags: t.tags },
    markdown: routes.markdown(t),
  });
}

export default async function TransmissionPage({ params }: PageProps<"/[lang]/[slug]">) {
  const { lang, slug } = await params;
  const t = resolve(lang, slug);
  if (!t) notFound();
  const dict = getDictionary(t.locale);
  const alternates = transmissionAlternates(t, getTranslation(t, otherLocale(t.locale)));
  const { previous, next } = getAdjacent(t);
  const related = t.related ? getTransmissionByNumber(t.locale, t.related) : undefined;
  const nav = <AdjacentNav previous={previous} next={next} upcomingNumber={latestNumber() + 1} dict={dict} />;

  if (t.type === "note") {
    return (
      <>
        <Header locale={t.locale} dict={dict} alternates={alternates} active="notes" />
        <main className="wrap flex flex-col items-center pb-24 pt-[clamp(48px,6vw,88px)]">
          <JsonLd data={transmissionJsonLd(t, dict)} />
          <NoteView t={t} dict={dict} related={related} />
          {nav}
        </main>
        <Footer dict={dict} markdownHref={routes.markdown(t)} />
      </>
    );
  }

  return (
    <>
      <Header locale={t.locale} dict={dict} alternates={alternates} reading />
      <main>
        <JsonLd data={transmissionJsonLd(t, dict)} />
        <ArticleHeader t={t} dict={dict} />
        <article className="flex flex-col items-center px-[clamp(20px,4vw,56px)] pb-24 pt-16">
          <div className="flex w-full flex-col gap-10">
            {t.type === "devlog" && <SeriesStrip t={t} dict={dict} />}
            {t.tldr.length > 0 && (
              <div className="mx-auto w-full max-w-[680px]">
                <KeyTakeaways
                  items={t.tldr}
                  linkedInText={postLinkedInText(t, absoluteUrl(routes.transmission(t)))}
                  dict={dict}
                />
              </div>
            )}
            <Markdown source={t.body} dict={dict} transmission={t} />
          </div>
          <SharePanel t={t} dict={dict} />
          {nav}
        </article>
      </main>
      <Footer dict={dict} markdownHref={routes.markdown(t)} />
    </>
  );
}

function ArticleHeader({ t, dict }: { t: Transmission; dict: Dictionary }) {
  return (
    <section className="wrap flex flex-col gap-7 pt-[clamp(48px,6vw,88px)]">
      <div className="flex flex-wrap items-end gap-x-7 gap-y-4">
        <span className="big-number text-[clamp(96px,12vw,180px)]" aria-hidden="true">
          {formatNumber(t.number)}
        </span>
        <div className="flex flex-wrap items-center gap-2.5 pb-1.5 font-mono text-[0.75rem] tracking-[0.06em] text-muted">
          <TypeChip type={t.type} dict={dict} mint />
          <span className="sr-only">{interpolate(dict.common.transmission, { number: formatNumber(t.number) })}</span>
          <time dateTime={t.date}>{formatDate(t.date, t.locale)}</time>
          <span aria-hidden="true">·</span>
          <span>{interpolate(dict.common.minRead, { count: t.readingMinutes })}</span>
          {t.tags.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{t.tags.join(", ")}</span>
            </>
          )}
        </div>
      </div>
      <h1 className="m-0 max-w-[1100px] font-display text-[clamp(2.6rem,5.6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
        {t.title}
      </h1>
      {t.cover && (
        <div className="relative mt-5 h-[clamp(240px,36vw,520px)] overflow-hidden rounded-[20px] border border-hairline bg-panel">
          <Image
            src={t.cover}
            alt={t.coverAlt ?? ""}
            fill
            fetchPriority="high"
            loading="eager"
            sizes="(max-width: 1328px) 100vw, 1216px"
            className="object-cover object-top"
          />
        </div>
      )}
    </section>
  );
}

function SeriesStrip({ t, dict }: { t: Transmission; dict: Dictionary }) {
  const series = t.series ? getSeriesById(t.locale, t.series) : undefined;
  if (!series) return null;
  return (
    <div className="mx-auto w-full max-w-[680px]">
      <Link
        href={`${routes.devlogs(t.locale)}#${series.id}`}
        className="meta inline-flex items-center gap-2 rounded-full border border-hairline px-3 py-1.5"
      >
        <span aria-hidden="true" className="size-1.5 rounded-full bg-mint" />
        {interpolate(dict.devlogs.partOf, { part: t.part ?? 1, series: series.title })}
      </Link>
    </div>
  );
}

function NoteView({ t, dict, related }: { t: Transmission; dict: Dictionary; related?: Transmission }) {
  const url = absoluteUrl(routes.transmission(t));
  return (
    <article className="flex w-full max-w-[840px] flex-col gap-10">
      <div className="flex flex-wrap items-end gap-x-7 gap-y-4">
        <h1 className="big-number m-0 text-[clamp(96px,12vw,180px)]">
          <span aria-hidden="true">{formatNumber(t.number)}</span>
          <span className="sr-only">{interpolate(dict.common.transmission, { number: formatNumber(t.number) })}</span>
        </h1>
        <div className="flex flex-wrap items-center gap-2.5 pb-1.5 font-mono text-[0.75rem] tracking-[0.06em] text-muted">
          <TypeChip type="note" dict={dict} />
          <time dateTime={t.date}>{formatDate(t.date, t.locale)}</time>
          {t.tags.map((tag) => (
            <span key={tag} className="chip chip-mint normal-case tracking-normal">
              {tag}
            </span>
          ))}
        </div>
      </div>
      <Markdown
        source={t.body}
        dict={dict}
        className="note-body font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-[1.25] tracking-[-0.025em] text-ink"
      />
      {related && <RelatedCard t={related} dict={dict} />}
      <div className="flex flex-wrap gap-2">
        <CopyButton
          text={noteLinkedInText(t, url)}
          label={dict.notes.copyForLinkedIn}
          copiedLabel={dict.common.copied}
          failedLabel={dict.common.copyFailed}
        />
        <ShareImageButton imageUrl={routes.noteCard(t)} filename={`signal-${t.slug}.png`} shareTitle={url}>
          <ImageIcon />
          {dict.notes.saveAsImage}
        </ShareImageButton>
        <Link href={routes.notes(t.locale)} className="btn-mini">
          {dict.notes.allNotes}
        </Link>
      </div>
    </article>
  );
}
