import type { Dictionary } from "@/lib/i18n";
import { padNumber } from "@/lib/i18n";
import { CopyButton } from "./CopyButton";

export function KeyTakeaways({ items, linkedInText, dict }: { items: string[]; linkedInText: string; dict: Dictionary }) {
  return (
    <aside
      aria-labelledby="takeaways"
      className="flex flex-col gap-4 rounded-[20px] border border-[rgba(52,211,153,0.28)] bg-note p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="takeaways" className="m-0 font-mono text-[0.75rem] font-normal uppercase tracking-[0.14em] text-mint">
          {dict.post.keyTakeaways}
        </h2>
        <CopyButton
          text={linkedInText}
          label={dict.post.copyAsLinkedIn}
          copiedLabel={dict.common.copied}
          failedLabel={dict.common.copyFailed}
          className="btn-mini text-ink"
        />
      </div>
      <ol className="m-0 flex list-none flex-col gap-2.5 p-0 text-base leading-[1.6] text-ink">
        {items.map((item, i) => (
          <li key={item} className="flex gap-3.5">
            <span aria-hidden="true" className="flex-none pt-[0.15em] font-mono text-[0.8rem] text-mint">
              {padNumber(i + 1).slice(1)}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </aside>
  );
}
