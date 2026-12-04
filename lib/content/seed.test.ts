import { describe, expect, it } from "vitest";
import { locales } from "@/lib/i18n/config";
import { getAdjacent, getTransmissions, latestNumber, loadLocale } from "./index";

// Guards the real content folder: every file must parse, and every transmission
// must exist in both languages so the language switch never dead-ends.
describe("content/", () => {
  it("parses in every locale", () => {
    for (const locale of locales) expect(loadLocale(locale).transmissions.length).toBeGreaterThan(0);
  });

  it("has the same transmissions, publish dates and series in every locale", () => {
    // Scheduled ones included: a translation with another date would go live on a different day.
    const [first, ...rest] = locales.map((l) => loadLocale(l, undefined, null));
    const shape = (t: { number: number; type: string; date: string }) => [t.number, t.type, t.date];
    for (const other of rest) {
      expect(other.transmissions.map(shape)).toEqual(first.transmissions.map(shape));
      expect(other.series.map((s) => s.id).sort()).toEqual(first.series.map((s) => s.id).sort());
    }
  });

  it("knows the newest number across languages, for the next-up card", () => {
    const numbers = locales.flatMap((l) => getTransmissions(l).map((t) => t.number));
    expect(latestNumber()).toBe(Math.max(...numbers));
  });

  it("links the newest transmission back to the previous one and has no next", () => {
    const [newest, second] = getTransmissions("en");
    expect(getAdjacent(newest)).toEqual({ previous: second, next: undefined });
  });
});
