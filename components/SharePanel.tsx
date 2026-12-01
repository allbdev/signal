import type { Transmission } from "@/lib/content/types";
import { formatNumber, type Dictionary } from "@/lib/i18n";
import { absoluteUrl, routes } from "@/lib/routes";
import { linkedInShareUrl } from "@/lib/social";
import { CopyButton } from "./CopyButton";
import { SignalIcon } from "./icons";

/** "Pass the signal on": a preview of the share card plus share, copy and download actions. */
export function SharePanel({ t, dict }: { t: Transmission; dict: Dictionary }) {
  const url = absoluteUrl(routes.transmission(t));
  return (
    <section
      aria-labelledby="share-title"
      className="mt-20 box-border flex w-full max-w-[1040px] flex-wrap items-center gap-x-12 gap-y-8 rounded-[20px] border border-hairline bg-panel p-[clamp(24px,4vw,40px)]"
    >
      <div
        aria-hidden="true"
        className="box-border flex aspect-[1200/630] max-w-[420px] flex-[1_1_300px] flex-col justify-between rounded-xl border border-hairline bg-night p-[22px]"
      >
        <div className="flex items-start justify-between">
          <span className="big-number text-[3.2rem]">{formatNumber(t.number)}</span>
          <SignalIcon size={16} />
        </div>
        <div className="font-display text-[1.15rem] font-semibold leading-[1.1] tracking-[-0.02em]">{t.title}</div>
      </div>
      <div className="flex flex-[1_1_320px] flex-col gap-4">
        <h2 id="share-title" className="m-0 font-display text-[1.6rem] font-semibold tracking-[-0.02em]">
          {dict.post.passItOn}
        </h2>
        <p className="m-0 leading-[1.65] text-muted">{dict.post.passItOnBody}</p>
        <div className="flex flex-wrap gap-2.5">
          <a href={linkedInShareUrl(url)} className="btn-primary px-5 py-3" target="_blank" rel="noopener noreferrer">
            {dict.post.shareOnLinkedIn}
          </a>
          <CopyButton
            text={url}
            label={dict.post.copyLink}
            copiedLabel={dict.common.copied}
            failedLabel={dict.common.copyFailed}
            icon={false}
            className="btn-secondary px-[18px] py-[11px] text-[0.92rem]"
          />
          <a
            href={routes.ogImage(t)}
            download={`signal-${t.slug}.png`}
            className="btn-secondary px-[18px] py-[11px] text-[0.92rem]"
          >
            {dict.post.downloadCard}
          </a>
        </div>
      </div>
    </section>
  );
}
