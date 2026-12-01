import type { ReactNode } from "react";

export function SectionTitle({ children, aside, id }: { children: ReactNode; aside?: ReactNode; id?: string }) {
  return (
    <div className="flex items-center gap-[18px]">
      <h2 id={id} className="m-0 font-display text-[2rem] font-semibold tracking-[-0.02em]">
        {children}
      </h2>
      <span className="h-px flex-1 bg-hairline" />
      {aside && <span className="meta text-[0.75rem]">{aside}</span>}
    </div>
  );
}

/** Big poster headline with a mint full stop, intro text and a count, used on listing pages. */
export function PageHero({ title, intro, count }: { title: string; intro: string; count: string }) {
  return (
    <section className="wrap flex flex-wrap items-end justify-between gap-x-16 gap-y-6 pb-14 pt-[clamp(56px,7vw,104px)]">
      <h1 className="m-0 font-display text-[clamp(3.5rem,9vw,8rem)] font-semibold leading-[0.88] tracking-[-0.05em]">
        {title}
        <span className="text-mint">.</span>
      </h1>
      <div className="flex flex-[0_1_460px] flex-col gap-4 pb-2.5">
        <p className="m-0 text-[1.1rem] leading-[1.7] text-muted">{intro}</p>
        <div className="meta text-[0.75rem]">{count}</div>
      </div>
    </section>
  );
}
