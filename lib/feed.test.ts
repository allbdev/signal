import { describe, expect, it } from "vitest";
import { getTransmissions } from "@/lib/content";
import { homeFeed, homePageCount } from "./feed";
import { site } from "./site";

describe("homeFeed", () => {
  const all = getTransmissions("en");

  it("puts the newest transmission in the hero and the rest in the grid", () => {
    const { latest, total, grid } = homeFeed("en", 1);
    expect(latest.number).toBe(Math.max(...all.map((t) => t.number)));
    expect(total).toBe(all.length);
    expect(grid.items).not.toContainEqual(latest);
    expect(grid.items.length).toBe(Math.min(site.perPage, all.length - 1));
  });

  it("pages through every remaining transmission exactly once", () => {
    const seen = Array.from({ length: homePageCount("en") }, (_, i) => homeFeed("en", i + 1).grid.items).flat();
    expect(seen.map((t) => t.number)).toEqual(all.slice(1).map((t) => t.number));
  });
});
