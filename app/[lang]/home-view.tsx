import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Pager } from "@/components/Pager";
import { SectionTitle } from "@/components/SectionTitle";
import { TopicBand } from "@/components/TopicBand";
import { TransmissionGrid } from "@/components/TransmissionGrid";
import { TuneIn } from "@/components/TuneIn";
import { TypeChip } from "@/components/Chip";
import { formatDate, formatNumber, getDictionary, interpolate, plural, type Locale } from "@/lib/i18n";
import { homeFeed } from "@/lib/feed";
import { routes } from "@/lib/routes";
import { localeAlternates } from "@/lib/seo";
import { websiteJsonLd } from "@/lib/structured-data";

export function HomeView({ locale, page }: { locale: Locale; page: number }) {
  const dict = getDictionary(locale);
  const { latest, total, grid } = homeFeed(locale, page);
  const pageHref = (p: number) => routes.homePage(locale, p);
  const status = interpolate(dict.home.page, { page, total: grid.totalPages });

  return (
    <>
      <Header locale={locale} dict={dict} alternates={localeAlternates((l) => routes.homePage(l, page))} active="all" />
      <main>
        {page === 1 && <JsonLd data={websiteJsonLd(locale, dict)} />}
        {page === 1 && latest && (
          <>
            <section className="wrap pb-14 pt-[clamp(48px,7vw,96px)]">
              <div className="flex flex-wrap items-end gap-x-14 gap-y-6">
                <div aria-hidden="true" className="big-number text-[clamp(120px,17vw,260px)]">
                  {formatNumber(latest.number)}
                </div>
                <div className="flex flex-[1_1_420px] flex-col gap-[18px] pb-2">
                  <div className="meta flex flex-wrap items-center gap-2.5 tracking-[0.08em]">
                    <TypeChip type={latest.type} dict={dict} mint />
                    <span>
                      {dict.home.latest} · {formatDate(latest.date, locale)} ·{" "}
                      {interpolate(dict.common.min, { count: latest.readingMinutes })}
                    </span>
                  </div>
                  <h1 className="m-0 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
                    <Link href={routes.transmission(latest)}>
                      <span className="sr-only">{interpolate(dict.common.transmission, { number: formatNumber(latest.number) })}: </span>
                      {latest.title ?? latest.excerpt ?? latest.body}
                    </Link>
                  </h1>
                  {latest.excerpt && latest.title && (
                    <p className="m-0 max-w-[560px] text-[1.1rem] leading-[1.7] text-muted">{latest.excerpt}</p>
                  )}
                </div>
              </div>
              {latest.cover && (
                <Link
                  href={routes.transmission(latest)}
                  tabIndex={-1}
                  className="card shot relative mt-12 block h-[clamp(220px,32vw,440px)] overflow-hidden"
                >
                  <Image
                    src={latest.cover}
                    alt={latest.coverAlt ?? ""}
                    fill
                    fetchPriority="high"
            loading="eager"
                    sizes="(max-width: 1328px) 100vw, 1216px"
                    className="object-cover object-top"
                  />
                </Link>
              )}
            </section>
            <TopicBand topics={dict.home.topics} />
          </>
        )}

        <section aria-labelledby="transmissions" className="wrap flex flex-col gap-8 py-[72px]">
          <SectionTitle id="transmissions" aside={plural(total, dict.home.total)}>
            {page === 1 ? dict.home.transmissions : `${dict.home.transmissions} · ${status}`}
          </SectionTitle>
          <TransmissionGrid items={grid.items} dict={dict} />
          <Pager
            page={page}
            totalPages={grid.totalPages}
            href={pageHref}
            olderLabel={dict.home.loadOlder}
            newerLabel={dict.home.newer}
            statusLabel={status}
          />
        </section>

        <TuneIn locale={locale} dict={dict} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
