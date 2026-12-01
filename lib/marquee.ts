/**
 * Seamless marquee maths. The band scrolls a track made of two identical halves by -50%, so the loop is
 * invisible only if one half is wider than the widest screen. Repeat the topics until each half has at
 * least `minChars` characters (monospace, so characters stand in for width).
 */

/** Characters one topic occupies on screen, including the " / " separator after it. */
export function topicLength(topic: string): number {
  return topic.length + 3;
}

/** Repeats the whole list (never a partial list, so the pattern stays intact) until it reaches `minChars`. */
export function marqueeRun(topics: readonly string[], minChars: number): string[] {
  if (topics.length === 0) return [];
  const cycle = topics.reduce((sum, topic) => sum + topicLength(topic), 0);
  const copies = Math.max(1, Math.ceil(minChars / cycle));
  return Array.from({ length: copies }, () => topics).flat();
}

/** Seconds for one half to scroll by, keeping the speed at `charsPerSecond` however long the run is. */
export function marqueeDuration(run: readonly string[], charsPerSecond: number): number {
  const chars = run.reduce((sum, topic) => sum + topicLength(topic), 0);
  return Math.round((chars / charsPerSecond) * 10) / 10;
}
