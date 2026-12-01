import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { SignalIcon } from "@/components/icons";
import { PageHero } from "@/components/SectionTitle";
import { getSeries, type SeriesWithParts } from "@/lib/content";
import { seriesLayout, showsNextPart, totalParts } from "@/lib/devlogs";
import { formatDate, formatNumber, getDictionary, interpolate, isLocale, plural, type Dictionary } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { localeAlternates, pageMetadata } from "@/lib/seo";
import { collectionJsonLd } from "@/lib/structured-data";

export async function generateMetadata({ params }: PageProps<"/[lang]/devlogs">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({
    locale: lang,
    title: dict.devlogs.title,
    description: dict.devlogs.intro,
    path: routes.devlogs(lang),
    alternates: localeAlternates(routes.devlogs),
    image: routes.pageOgImage(lang, "devlogs"),
    markdown: routes.pageMarkdown(lang, "devlogs"),
  });
}

export default async function DevlogsPage({ params }: PageProps<"/[lang]/devlogs">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const series = getSeries(lang);
  const count = interpolate(dict.devlogs.count, {
    series: plural(series.length, dict.devlogs.series),
    parts: plural(totalParts(series), dict.devlogs.parts),
  });

  return (
    <>
      <Header locale={lang} dict={dict} alternates={localeAlternates(routes.devlogs)} active="devlogs" />
      <main>
        <JsonLd
          data={collectionJsonLd(lang, {
            name: dict.devlogs.title,
            description: dict.devlogs.intro,
            path: routes.devlogs(lang),
            items: series.flatMap((s) => s.parts),
            dict,
          })}
        />
        <PageHero title={dict.devlogs.title} intro={dict.devlogs.intro} count={count} />
        <div className="wrap flex flex-col gap-[72px] pb-24">
          {series.length === 0 && <p className="text-muted">{dict.devlogs.empty}</p>}
          {series.map((s) => {
            const layout = seriesLayout(s);
            if (layout === "compact") return <CompactSeries key={s.id} s={s} dict={dict} />;
            return (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="flex scroll-mt-6 flex-col gap-6">
                <SeriesCard s={s} dict={dict} />
                {layout === "timeline" && <Timeline s={s} dict={dict} />}
              </section>
            );
          })}
        </div>
      </main>
      <Footer dict={dict} />
    </>
  );
}

function StatusChip({ s, dict }: { s: SeriesWithParts; dict: Dictionary }) {
  const shipped = s.status === "shipped";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-[5px] ${
        shipped ? "border-[rgba(52,211,153,0.5)] bg-[rgba(52,211,153,0.08)] text-ink" : "border-hairline"
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-[7px] rounded-full ${shipped ? "bg-mint" : "box-border border border-muted"}`}
      />
      {dict.devlogs.status[s.status]}
    </span>
  );
}

function partsLine(s: SeriesWithParts, dict: Dictionary) {
  const parts = plural(s.parts.length, dict.devlogs.parts);
  return s.updated
    ? `${parts} · ${interpolate(dict.devlogs.updated, { date: formatDate(s.updated, s.locale, "short") })}`
    : parts;
}

function SeriesCard({ s, dict }: { s: SeriesWithParts; dict: Dictionary }) {
  const first = s.parts[0];
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] overflow-hidden rounded-[20px] border border-hairline bg-panel">
      <div className="relative min-h-[280px] bg-raised">
        {s.cover && (
          <Image src={s.cover} alt={s.coverAlt ?? ""} fill sizes="(max-width: 900px) 100vw, 640px" className="object-cover" />
        )}
      </div>
      <div className="flex flex-col justify-center gap-4 p-10">
        <h2 id={`${s.id}-title`} className="m-0 font-display text-[2.2rem] font-semibold leading-[1.05] tracking-[-0.025em]">
          {s.title}
        </h2>
        <div className="meta flex flex-wrap items-center gap-2.5">
          <StatusChip s={s} dict={dict} />
          <span>{partsLine(s, dict)}</span>
        </div>
        <p className="m-0 leading-[1.65] text-muted">{s.description}</p>
        {first && (
          <Link href={routes.transmission(first)} className="btn-secondary mt-1 self-start px-5 py-[11px] text-[0.9rem]">
            {s.status === "shipped" ? dict.devlogs.readTheSeries : dict.devlogs.startFromPart1}
          </Link>
        )}
      </div>
    </div>
  );
}

function Timeline({ s, dict }: { s: SeriesWithParts; dict: Dictionary }) {
  return (
    <ol className="relative m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-5 p-0 pt-7">
      <span aria-hidden="true" className="absolute inset-x-3.5 top-1.5 h-px bg-[rgba(52,211,153,0.35)]" />
      {s.parts.map((part) => (
        <li key={part.slug} className="relative flex">
          <span
            aria-hidden="true"
            className="absolute -top-7 left-6 size-3 rounded-full border-[3px] border-night bg-mint"
          />
          <Link href={routes.transmission(part)} className="card flex w-full flex-col gap-3 p-6">
            <span className="meta flex justify-between">
              <span>
                {interpolate(dict.devlogs.part, { part: part.part ?? 1 })} · {formatNumber(part.number)}
              </span>
              <time dateTime={part.date}>{formatDate(part.date, part.locale, "short")}</time>
            </span>
            <span className="font-display text-[1.25rem] font-semibold leading-[1.25] tracking-[-0.015em]">{part.title}</span>
          </Link>
        </li>
      ))}
      {showsNextPart(s) && (
        <li className="relative flex flex-col gap-3 rounded-[20px] border border-dashed border-[rgba(151,166,180,0.22)] p-6">
          <span
            aria-hidden="true"
            className="absolute -top-7 left-6 box-border size-3 rounded-full border border-muted bg-night"
          />
          <span className="meta">
            {interpolate(dict.devlogs.part, { part: s.parts.length + 1 })} · {dict.devlogs.next}
          </span>
          <span className="font-display text-[1.25rem] font-semibold leading-[1.25] tracking-[-0.015em] text-muted">
            {s.nextPart}
          </span>
        </li>
      )}
    </ol>
  );
}

function CompactSeries({ s, dict }: { s: SeriesWithParts; dict: Dictionary }) {
  const first = s.parts[0];
  const chip = s.parts.length
    ? partsLine(s, dict)
    : `${interpolate(dict.devlogs.part, { part: 1 })} · ${dict.devlogs.next}`;
  return (
    <section
      id={s.id}
      aria-labelledby={`${s.id}-title`}
      className="flex scroll-mt-6 flex-wrap items-center gap-x-12 gap-y-6 rounded-[20px] border border-dashed border-[rgba(151,166,180,0.22)] p-10"
    >
      <SignalIcon size={72} className="flex-none" />
      <div className="flex flex-[1_1_360px] flex-col gap-2.5">
        <h2 id={`${s.id}-title`} className="m-0 font-display text-[1.6rem] font-semibold tracking-[-0.02em]">
          {first ? <Link href={routes.transmission(first)}>{s.title}</Link> : s.title}
        </h2>
        <p className="m-0 leading-[1.65] text-muted">{s.description}</p>
      </div>
      <span className="meta rounded-full border border-hairline px-3 py-1.5">{chip}</span>
    </section>
  );
}
