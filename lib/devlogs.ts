import type { SeriesWithParts } from "@/lib/content/types";

export type SeriesLayout = "timeline" | "card" | "compact";

/**
 * How a series is shown on the devlogs page: series without a cover get the
 * compact card, finished (shipped) series get a card only, and series still in
 * progress get the parts timeline.
 */
export function seriesLayout(series: Pick<SeriesWithParts, "cover" | "status" | "parts">): SeriesLayout {
  if (!series.cover) return "compact";
  if (series.status === "shipped" || series.parts.length === 0) return "card";
  return "timeline";
}

/** Whether to show the dashed "next part" card at the end of the timeline. */
export function showsNextPart(series: Pick<SeriesWithParts, "status" | "nextPart">): boolean {
  return series.status !== "shipped" && Boolean(series.nextPart);
}

export function totalParts(series: Pick<SeriesWithParts, "parts">[]): number {
  return series.reduce((sum, s) => sum + s.parts.length, 0);
}
