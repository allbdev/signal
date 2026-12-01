import { describe, expect, it } from "vitest";
import en from "./dictionaries/en";
import pt from "./dictionaries/pt";
import { isLocale, otherLocale } from "./config";
import { formatDate, formatMonth, formatNumber, interpolate, padNumber, parseIsoDate, plural } from "./format";
import { localeFromPathname, negotiateLocale, parseAcceptLanguage } from "./negotiate";

type Leaf = { path: string; value: string };

function leaves(value: unknown, path = ""): Leaf[] {
  if (typeof value === "string") return [{ path, value }];
  if (Array.isArray(value)) return value.flatMap((v, i) => leaves(v, `${path}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
  }
  return [];
}

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe("dictionaries", () => {
  const enLeaves = leaves(en);
  const ptLeaves = leaves(pt);

  it("have exactly the same keys, including array lengths", () => {
    expect(ptLeaves.map((l) => l.path)).toEqual(enLeaves.map((l) => l.path));
  });

  it("have no empty strings", () => {
    for (const leaf of [...enLeaves, ...ptLeaves]) expect(leaf.value.trim(), leaf.path).not.toBe("");
  });

  it("use the same placeholders in both languages", () => {
    const ptByPath = new Map(ptLeaves.map((l) => [l.path, l.value]));
    for (const leaf of enLeaves) {
      expect(placeholders(ptByPath.get(leaf.path)!), leaf.path).toEqual(placeholders(leaf.value));
    }
  });
});

describe("locale config", () => {
  it("recognises supported locales only", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("pt")).toBe(true);
    expect(isLocale("pt-BR")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });

  it("swaps to the other locale", () => {
    expect(otherLocale("en")).toBe("pt");
    expect(otherLocale("pt")).toBe("en");
  });
});

describe("negotiateLocale", () => {
  it("orders tags by quality, then by position", () => {
    expect(parseAcceptLanguage("en;q=0.5, pt-BR, fr;q=0.8")).toEqual(["pt-br", "fr", "en"]);
  });

  it("drops tags with q=0 and handles empty headers", () => {
    expect(parseAcceptLanguage("pt;q=0, en")).toEqual(["en"]);
    expect(parseAcceptLanguage("")).toEqual([]);
    expect(parseAcceptLanguage(null)).toEqual([]);
  });

  it("maps any Portuguese variant to pt", () => {
    expect(negotiateLocale("pt-BR,pt;q=0.9,en;q=0.8")).toBe("pt");
    expect(negotiateLocale("pt-PT")).toBe("pt");
  });

  it("prefers the first supported language", () => {
    expect(negotiateLocale("fr-FR, en-US;q=0.9, pt;q=0.8")).toBe("en");
  });

  it("falls back to English", () => {
    expect(negotiateLocale("de-DE, fr")).toBe("en");
    expect(negotiateLocale(undefined)).toBe("en");
    expect(negotiateLocale("*")).toBe("en");
  });

  it("reads the locale prefix of a path", () => {
    expect(localeFromPathname("/pt/notes")).toBe("pt");
    expect(localeFromPathname("/en")).toBe("en");
    expect(localeFromPathname("/")).toBeNull();
    expect(localeFromPathname("/english")).toBeNull();
  });
});

describe("formatting", () => {
  it("parses ISO dates in UTC and rejects invalid ones", () => {
    expect(parseIsoDate("2026-11-24").toISOString()).toBe("2026-11-24T00:00:00.000Z");
    expect(() => parseIsoDate("2026-02-30")).toThrow();
    expect(() => parseIsoDate("24/11/2026")).toThrow();
  });

  it("formats dates per locale without shifting the day", () => {
    expect(formatDate("2026-11-24", "en")).toBe("Nov 24, 2026");
    expect(formatDate("2026-11-24", "en", "short")).toBe("Nov 24");
    expect(formatDate("2026-11-24", "pt")).toBe("24 de nov. de 2026");
    expect(formatDate("2026-01-01", "en")).toBe("Jan 1, 2026");
    expect(formatMonth("2026-12-01", "en")).toBe("Dec 2026");
  });

  it("pads transmission numbers to three digits", () => {
    expect(padNumber(7)).toBe("007");
    expect(padNumber(1234)).toBe("1234");
    expect(formatNumber(14)).toBe("#014");
  });

  it("interpolates placeholders and leaves unknown ones untouched", () => {
    expect(interpolate("{count} min", { count: 9 })).toBe("9 min");
    expect(interpolate("{a} {b}", { a: 1 })).toBe("1 {b}");
  });

  it("picks plural forms", () => {
    const forms = { one: "{count} note", other: "{count} notes" };
    expect(plural(1, forms)).toBe("1 note");
    expect(plural(0, forms)).toBe("0 notes");
    expect(plural(6, forms)).toBe("6 notes");
  });
});
