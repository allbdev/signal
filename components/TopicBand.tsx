/** Slow scrolling strip of topics. Duplicated once so the loop is seamless; paused under reduced motion. */
export function TopicBand({ topics }: { topics: string[] }) {
  const run = topics.map((topic) => (
    <span key={topic}>
      {topic.toUpperCase()} <span className="text-mint">/</span>{" "}
    </span>
  ));
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden whitespace-nowrap border-y border-hairline py-4 font-mono text-[0.8rem] tracking-[0.08em] text-muted"
    >
      <div className="inline-block animate-marquee">
        {run}
        {run}
      </div>
    </div>
  );
}
