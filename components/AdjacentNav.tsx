import Link from "next/link";
import type { Transmission } from "@/lib/content/types";
import { formatNumber, interpolate, type Dictionary } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { markdownToPlainText } from "@/lib/markdown";
import { site } from "@/lib/site";
import { truncate } from "@/lib/social";

interface Props {
  previous?: Transmission;
  next?: Transmission;
  upcomingNumber: number;
  dict: Dictionary;
}

const titleOf = (t: Transmission) => t.title ?? truncate(markdownToPlainText(t.body), 90);

/** Previous transmission, and either the next one or a "#015 is on its way" card that pushes Follow. */
export function AdjacentNav({ previous, next, upcomingNumber, dict }: Props) {
  return (
    <nav
      aria-label={dict.post.moreTransmissions}
      className="mt-14 grid w-full max-w-[1040px] grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5"
    >
      {previous && (
        <Link href={routes.transmission(previous)} rel="prev" className="card flex flex-col gap-3.5 bg-transparent p-7">
          <span className="meta">{interpolate(dict.post.previous, { number: formatNumber(previous.number) })}</span>
          <span className="font-display text-[1.45rem] font-semibold leading-[1.2] tracking-[-0.02em]">{titleOf(previous)}</span>
        </Link>
      )}
      {next ? (
        <Link href={routes.transmission(next)} rel="next" className="card group flex flex-col gap-3.5 bg-transparent p-7">
          <span className="meta">{interpolate(dict.post.nextLabel, { number: formatNumber(next.number) })}</span>
          <span className="font-display text-[1.45rem] font-semibold leading-[1.2] tracking-[-0.02em]">{titleOf(next)}</span>
        </Link>
      ) : (
        <a
          href={site.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="card card-note group flex flex-col gap-3.5 p-7"
        >
          <span className="meta text-mint">{dict.post.nextUp}</span>
          <span className="flex items-center justify-between gap-3 font-display text-[1.45rem] font-semibold leading-[1.2] tracking-[-0.02em]">
            {interpolate(dict.post.onItsWay, { number: formatNumber(upcomingNumber) })}
            <span aria-hidden="true" className="text-mint transition-transform duration-300 ease-signal group-hover:translate-x-1.5">
              →
            </span>
          </span>
        </a>
      )}
    </nav>
  );
}
