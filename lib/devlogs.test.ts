import { describe, expect, it } from "vitest";
import type { Transmission } from "@/lib/content/types";
import { seriesLayout, showsNextPart, totalParts } from "./devlogs";

const parts = (n: number) => Array.from({ length: n }, () => ({}) as Transmission);

describe("devlog series layout", () => {
  it("uses the compact card when there is no cover", () => {
    expect(seriesLayout({ status: "in-development", parts: parts(2) })).toBe("compact");
  });

  it("shows only the card for shipped series or series with no parts yet", () => {
    expect(seriesLayout({ cover: "/a.webp", status: "shipped", parts: parts(2) })).toBe("card");
    expect(seriesLayout({ cover: "/a.webp", status: "in-development", parts: [] })).toBe("card");
  });

  it("shows the timeline for series still in progress", () => {
    expect(seriesLayout({ cover: "/a.webp", status: "in-development", parts: parts(1) })).toBe("timeline");
    expect(seriesLayout({ cover: "/a.webp", status: "paused", parts: parts(3) })).toBe("timeline");
  });

  it("teases the next part only for unfinished series that have one", () => {
    expect(showsNextPart({ status: "in-development", nextPart: "Soon" })).toBe(true);
    expect(showsNextPart({ status: "shipped", nextPart: "Soon" })).toBe(false);
    expect(showsNextPart({ status: "in-development" })).toBe(false);
  });

  it("counts parts across series", () => {
    expect(totalParts([{ parts: parts(2) }, { parts: parts(3) }, { parts: [] }])).toBe(5);
  });
});
