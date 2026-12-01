import { marqueeDuration, marqueeRun } from "@/lib/marquee";

/**
 * Enough characters per half to cover a ~5000px-wide screen at this font size (~8.7px per character),
 * so the band never shows an empty gap before the loop restarts.
 */
const MIN_CHARS = 600;
/** Same speed as the original 40s loop over one copy of the topics. */
const CHARS_PER_SECOND = 2.3;

/** Slow scrolling strip of topics: two identical halves scrolled by -50%; paused under reduced motion. */
export function TopicBand({ topics }: { topics: string[] }) {
  const run = marqueeRun(topics, MIN_CHARS);
  const half = (copy: number) => (
    <div className="flex shrink-0">
      {run.map((topic, i) => (
        <span key={`${copy}-${i}`} className="shrink-0 pr-[1ch]">
          {topic.toUpperCase()} <span className="text-mint">/</span>
        </span>
      ))}
    </div>
  );
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden whitespace-nowrap border-y border-hairline py-4 font-mono text-[0.8rem] tracking-[0.08em] text-muted"
    >
      <div
        className="flex w-max animate-marquee"
        style={{ animationDuration: `${marqueeDuration(run, CHARS_PER_SECOND)}s` }}
      >
        {half(0)}
        {half(1)}
      </div>
    </div>
  );
}
