import Link from "next/link";
import type { Transmission } from "@/lib/content/types";
import { formatNumber, interpolate, type Dictionary } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { markdownToPlainText } from "@/lib/markdown";
import { truncate } from "@/lib/social";

/** Compact linked card to a related transmission, with a thumbnail when it has a cover. */
export function RelatedCard({ t, dict }: { t: Transmission; dict: Dictionary }) {
  const label = interpolate(t.type === "devlog" ? dict.notes.relatedDevlog : dict.notes.related, {
    number: formatNumber(t.number),
  });
  return (
    <Link href={routes.transmission(t)} className="card shot flex items-center gap-4 overflow-hidden rounded-2xl">
      {t.cover && (
        <span className="h-20 w-32 flex-none overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={t.cover} alt="" loading="lazy" className="block size-full object-cover" />
        </span>
      )}
      <span className={`flex flex-col gap-1 py-3 pr-4 ${t.cover ? "" : "pl-5"}`}>
        <span className="meta">{label}</span>
        <span className="font-display font-semibold">{t.title ?? truncate(markdownToPlainText(t.body), 80)}</span>
      </span>
    </Link>
  );
}
