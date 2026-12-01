import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { site } from "@/lib/site";
import { SignalIcon } from "./icons";
import type { Alternates } from "@/lib/seo";
import { ReadingProgress } from "./ReadingProgress";

export type NavKey = "all" | "posts" | "notes" | "devlogs" | "about";

interface Props {
  locale: Locale;
  dict: Dictionary;
  alternates: Alternates;
  active?: NavKey;
  /** Reading mode: replaces the menu with a progress line, as on the post page. */
  reading?: boolean;
}

export function Header({ locale, dict, alternates, active, reading = false }: Props) {
  const nav: { key: NavKey; href: string; label: string }[] = [
    { key: "all", href: routes.home(locale), label: dict.nav.all },
    { key: "posts", href: routes.posts(locale), label: dict.nav.posts },
    { key: "notes", href: routes.notes(locale), label: dict.nav.notes },
    { key: "devlogs", href: routes.devlogs(locale), label: dict.nav.devlogs },
    { key: "about", href: routes.about(locale), label: dict.nav.about },
  ];

  return (
    <header className="relative flex flex-wrap items-center justify-between gap-4 border-b border-hairline px-[clamp(20px,4vw,56px)] py-5">
      <Link href={routes.home(locale)} aria-label={dict.brand.homeLabel} className="flex items-center gap-3 hover:text-ink">
        <SignalIcon />
        <span className="font-display text-[1.35rem] font-bold tracking-[-0.03em]">signal</span>
        {!reading && <span className="meta hidden sm:inline">{dict.brand.byline}</span>}
      </Link>

      {reading ? (
        <div className="order-last flex w-full sm:order-none sm:w-auto sm:flex-[1_1_200px] sm:justify-center">
          <ReadingProgress label={dict.nav.readingProgress} />
        </div>
      ) : (
        <nav
          aria-label={dict.nav.label}
          className="order-last -mb-5 flex w-full gap-x-7 overflow-x-auto text-[0.92rem] font-medium whitespace-nowrap md:order-none md:mb-0 md:w-auto"
        >
          {nav.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={item.key === active ? "page" : undefined}
              className={
                item.key === active
                  ? "py-2.5 text-ink shadow-[inset_0_-1px_0_var(--color-mint)]"
                  : "py-2.5 text-muted"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}

      <div className="flex items-center gap-2.5">
        <LanguageSwitch locale={locale} dict={dict} alternates={alternates} />
        <a href={site.links.linkedin} className="btn-primary" target="_blank" rel="noopener noreferrer">
          {dict.nav.follow}
        </a>
      </div>
    </header>
  );
}

function LanguageSwitch({ locale, dict, alternates }: { locale: Locale; dict: Dictionary; alternates: Alternates }) {
  const options = [
    { locale: "en" as const, label: "EN", href: alternates.en, title: "Read in English" },
    { locale: "pt" as const, label: "PT", href: alternates.pt, title: "Ler em português" },
  ];
  return (
    <nav aria-label={dict.nav.languageLabel} className="flex overflow-hidden rounded-lg border border-hairline font-mono text-[0.72rem]">
      {options.map((option) =>
        option.locale === locale ? (
          <span key={option.locale} aria-current="true" className="bg-raised px-2.5 py-1.5 text-ink">
            {option.label}
          </span>
        ) : (
          <Link
            key={option.locale}
            href={option.href}
            hrefLang={option.locale === "pt" ? "pt-BR" : "en"}
            lang={option.locale === "pt" ? "pt-BR" : "en"}
            title={option.title}
            className="px-2.5 py-1.5 text-muted"
          >
            {option.label}
          </Link>
        ),
      )}
    </nav>
  );
}
