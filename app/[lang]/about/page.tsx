import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { SectionTitle } from "@/components/SectionTitle";
import { getTransmissions } from "@/lib/content";
import { getDictionary, isLocale, type Dictionary, type Locale } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { localeAlternates, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { profileJsonLd } from "@/lib/structured-data";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({
    locale: lang,
    title: dict.about.title,
    description: dict.about.why[0],
    path: routes.about(lang),
    alternates: localeAlternates(routes.about),
    image: routes.pageOgImage(lang, "about"),
    markdown: routes.pageMarkdown(lang, "about"),
  });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <>
      <Header locale={lang} dict={dict} alternates={localeAlternates(routes.about)} active="about" />
      <main>
        <JsonLd data={profileJsonLd(lang, dict)} />
        <section className="wrap flex flex-col gap-8 pb-16 pt-[clamp(56px,7vw,104px)]">
          <h1 className="m-0 max-w-[1100px] font-display text-[clamp(2.6rem,5.8vw,5.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            {dict.about.headlineStart} <span className="text-mint">{dict.about.headlineAccent}</span>
          </h1>
          <div className="meta flex flex-wrap items-center gap-x-5 gap-y-3 text-[0.75rem]">
            <span>{dict.about.role}</span>
            <span aria-hidden="true">·</span>
            <span>{dict.about.location}</span>
            <span aria-hidden="true">·</span>
            <a href={site.links.portfolio} {...external} className="inline-flex items-center gap-2.5 text-ink">
              <span aria-hidden="true" className="live-dot" />
              {dict.about.available}
            </a>
          </div>
        </section>

        <div className="wrap flex flex-col gap-20 pb-24">
          <section className="flex flex-wrap gap-x-[72px] gap-y-10 border-t border-hairline pt-12">
            <div className="flex max-w-[620px] flex-[1_1_420px] flex-col gap-5 text-[1.1rem] leading-[1.75] text-body">
              <h2 className="m-0 mb-1 font-display text-[2rem] font-semibold tracking-[-0.025em] text-ink">
                {dict.about.whyTitle}
              </h2>
              {dict.about.why.map((paragraph) => (
                <p key={paragraph} className="m-0">
                  {paragraph}
                </p>
              ))}
            </div>
            <dl className="m-0 flex flex-[1_1_320px] flex-col self-start">
              {dict.about.facts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={`flex gap-6 py-4 ${i < dict.about.facts.length - 1 ? "border-b border-hairline" : ""}`}
                >
                  <dt className="flex-[0_0_120px] pt-[3px] font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="m-0">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="flex flex-col gap-7">
            <SectionTitle>{dict.about.findTitle}</SectionTitle>
            <FindCards locale={lang} dict={dict} />
          </section>

          <section className="flex flex-wrap items-center gap-x-16 gap-y-8">
            <div className="flex max-w-[520px] flex-[1_1_360px] flex-col gap-3">
              <h2 className="m-0 font-display text-[2rem] font-semibold tracking-[-0.025em]">{dict.about.madeTitle}</h2>
              <p className="m-0 text-[1.05rem] leading-[1.7] text-muted">{dict.about.madeBody}</p>
            </div>
            <ContentTree locale={lang} dict={dict} />
          </section>

          <section className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8 border-t border-hairline pt-14">
            <h2 className="m-0 font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              {dict.about.sayHi}
              <span className="text-mint">.</span>
            </h2>
            <div className="flex flex-wrap gap-3">
              <a href={site.links.linkedin} {...external} className="btn-primary btn-lg">
                {dict.home.followOnLinkedIn}
              </a>
              <a href={site.links.email} className="btn-secondary">
                {dict.about.email}
              </a>
              <a href={site.links.github} {...external} className="btn-secondary">
                GitHub
              </a>
              <a href={site.links.portfolio} {...external} className="btn-secondary">
                {dict.about.portfolio}
              </a>
              <a href={routes.rss(lang)} className="btn-secondary">
                RSS
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer dict={dict} />
    </>
  );
}

function FindCards({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const cards = [
    { type: "post" as const, href: routes.posts(locale) },
    { type: "note" as const, href: routes.notes(locale) },
    { type: "devlog" as const, href: routes.devlogs(locale) },
  ];
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
      {cards.map(({ type, href }) => (
        <Link key={type} href={href} className={`card flex flex-col gap-3.5 p-7 ${type === "note" ? "card-note" : ""}`}>
          <span className={`chip self-start ${type === "note" ? "chip-mint" : ""}`}>{dict.types[type]}</span>
          <span className="font-display text-[1.35rem] font-semibold tracking-[-0.015em]">{dict.about.find[type].title}</span>
          <span className="leading-[1.6] text-muted">{dict.about.find[type].body}</span>
        </Link>
      ))}
    </div>
  );
}

/** Terminal showing the four newest files in content/, so it stays true as posts are added. */
function ContentTree({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const files = getTransmissions(locale).slice(0, 4);
  const width = Math.max(...files.map((f) => f.slug.length)) + 6;
  return (
    <div className="codeblock flex-[1_1_420px]">
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-[rgba(151,166,180,0.12)] px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#3a434d]" />
        <span className="size-2.5 rounded-full bg-[#3a434d]" />
        <span className="size-2.5 rounded-full bg-[#3a434d]" />
      </div>
      <pre className="code-pre" tabIndex={0}>
        <span className="text-[#35d49a]">$</span> tree content/{locale}
        {"\n"}content/{locale}
        {files.map((f, i) => (
          <span key={f.slug}>
            {"\n"}
            {i === files.length - 1 ? "└── " : "├── "}
            {`${f.slug}.md`.padEnd(width)}
            <span className="text-[#8b9caa]">{dict.types[f.type].toLowerCase()}</span>
          </span>
        ))}
      </pre>
    </div>
  );
}
