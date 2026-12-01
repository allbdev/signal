import Image from "next/image";
import Link from "next/link";
import type { Transmission } from "@/lib/content/types";
import { formatDate, formatNumber, interpolate, type Dictionary } from "@/lib/i18n";
import { absoluteUrl, routes } from "@/lib/routes";
import { noteLinkedInText } from "@/lib/social";
import { TypeChip } from "./Chip";
import { CopyButton } from "./CopyButton";
import { Markdown } from "./Markdown";

interface Props {
  t: Transmission;
  dict: Dictionary;
  /** h2 on listing pages where cards sit right under the h1; h3 under a section title. */
  headingLevel?: 2 | 3;
}

function Meta({ t, dict }: Pick<Props, "t" | "dict">) {
  const parts = [formatDate(t.date, t.locale, "short"), interpolate(dict.common.min, { count: t.readingMinutes })];
  if (t.tags.length) parts.push(t.tags.join(", "));
  return <div className="meta mt-auto">{parts.join(" · ")}</div>;
}

export function TransmissionCard({ t, dict, headingLevel = 3 }: Props) {
  if (t.type === "note") return <NoteCard t={t} dict={dict} />;
  if (t.type === "devlog" && t.cover) return <DevlogCard t={t} dict={dict} headingLevel={headingLevel} cover={t.cover} />;
  const Heading = `h${headingLevel}` as const;
  return (
    <Link href={routes.transmission(t)} className="card flex flex-col gap-4 p-7">
      <div className="flex items-start justify-between gap-3">
        <span className="big-number text-[3.5rem] leading-[0.85]" aria-hidden="true">
          {formatNumber(t.number)}
        </span>
        <TypeChip type={t.type} dict={dict} />
      </div>
      <Heading className="m-0 font-display text-[1.45rem] font-semibold leading-[1.2] tracking-[-0.015em]">
        <span className="sr-only">{interpolate(dict.common.transmission, { number: formatNumber(t.number) })}: </span>
        {t.title}
      </Heading>
      {t.excerpt && <p className="m-0 leading-[1.6] text-muted">{t.excerpt}</p>}
      <Meta t={t} dict={dict} />
    </Link>
  );
}

function DevlogCard({ t, dict, headingLevel = 3, cover }: Props & { cover: string }) {
  const Heading = `h${headingLevel}` as const;
  return (
    <Link href={routes.transmission(t)} className="card flex flex-col overflow-hidden">
      <div className="shot relative h-[150px] overflow-hidden">
        <Image
          src={cover}
          alt={t.coverAlt ?? ""}
          fill
          sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 400px"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 px-7 pb-7 pt-6">
        <div className="flex items-center justify-between gap-3">
          <span className="big-number text-[2.4rem] leading-[0.9]" aria-hidden="true">
            {formatNumber(t.number)}
          </span>
          <TypeChip type={t.type} dict={dict} />
        </div>
        <Heading className="m-0 font-display text-[1.3rem] font-semibold leading-[1.25] tracking-[-0.015em]">
          <span className="sr-only">{interpolate(dict.common.transmission, { number: formatNumber(t.number) })}: </span>
          {t.title}
        </Heading>
        <Meta t={t} dict={dict} />
      </div>
    </Link>
  );
}

function NoteCard({ t, dict }: Pick<Props, "t" | "dict">) {
  const url = absoluteUrl(routes.transmission(t));
  return (
    <article className="card card-note flex flex-col gap-4 p-7">
      <div className="flex items-start justify-between gap-3">
        <Link href={routes.transmission(t)} className="big-number text-[3.5rem] leading-[0.85] hover:text-mint">
          <span aria-hidden="true">{formatNumber(t.number)}</span>
          <span className="sr-only">{interpolate(dict.common.transmission, { number: formatNumber(t.number) })}</span>
        </Link>
        <TypeChip type="note" dict={dict} />
      </div>
      <Markdown
        source={t.body}
        dict={dict}
        className="note-body font-display text-[1.3rem] font-medium leading-[1.4] tracking-[-0.01em] text-ink"
      />
      <div className="mt-auto flex items-center justify-between gap-3">
        <span className="meta">{formatDate(t.date, t.locale, "short")}</span>
        <CopyButton
          text={noteLinkedInText(t, url)}
          label={dict.notes.copyForLinkedIn}
          copiedLabel={dict.common.copied}
          failedLabel={dict.common.copyFailed}
        />
      </div>
    </article>
  );
}
