import type { Dictionary, Locale } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { site } from "@/lib/site";

export function TuneIn({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="wrap flex flex-wrap items-end justify-between gap-x-16 gap-y-8 border-t border-hairline py-[clamp(64px,8vw,112px)]">
      <h2 className="m-0 font-display text-[clamp(3rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
        {dict.home.tuneIn}
        <span className="text-mint">.</span>
      </h2>
      <div className="flex flex-[0_1_440px] flex-col gap-5">
        <p className="m-0 text-[1.1rem] leading-[1.7] text-muted">{dict.home.tuneInBody}</p>
        <div className="flex flex-wrap gap-3">
          <a href={site.links.linkedin} className="btn-primary btn-lg" target="_blank" rel="noopener noreferrer">
            {dict.home.followOnLinkedIn}
          </a>
          <a href={routes.rss(locale)} className="btn-secondary">
            {dict.home.rss}
          </a>
          <a href={site.links.github} className="btn-secondary" target="_blank" rel="noopener noreferrer">
            {dict.home.github}
          </a>
        </div>
      </div>
    </section>
  );
}
