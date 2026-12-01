import { describe, expect, it } from "vitest";
import { locales } from "@/lib/i18n/config";
import { loadLocale } from "./index";

// Guards the real content folder: every file must parse, and every transmission
// must exist in both languages so the language switch never dead-ends.
describe("content/", () => {
  it("parses in every locale", () => {
    for (const locale of locales) expect(loadLocale(locale).transmissions.length).toBeGreaterThan(0);
  });

  it("has the same transmissions and series in every locale", () => {
    const [first, ...rest] = locales.map((l) => loadLocale(l));
    for (const other of rest) {
      expect(other.transmissions.map((t) => [t.number, t.type])).toEqual(first.transmissions.map((t) => [t.number, t.type]));
      expect(other.series.map((s) => s.id).sort()).toEqual(first.series.map((s) => s.id).sort());
    }
  });
});
