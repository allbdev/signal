import { describe, expect, it } from "vitest";
import type { Transmission } from "@/lib/content/types";
import en from "@/lib/i18n/dictionaries/en";
import pt from "@/lib/i18n/dictionaries/pt";
import { noteCardModel, pageCardModel, pageCardNames, quoteCardModel, shareCardModel } from "./model";

const base: Transmission = {
  locale: "en",
  number: 14,
  slug: "014-x",
  type: "post",
  title: "Shipping a SaaS solo: what 540 merged PRs taught me",
  date: "2026-11-24",
  tldr: [],
  tags: [],
  draft: false,
  body: "Body",
  readingMinutes: 9,
};

describe("share card", () => {
  it("matches the og-card layout: label, title, byline and background number", () => {
    expect(shareCardModel(base, en)).toMatchObject({
      label: "#014 · POST",
      title: base.title,
      byline: "Vinícius Albuquerque · 9 min read",
      backgroundNumber: "14",
    });
  });

  it("localises the type and reading time", () => {
    expect(shareCardModel({ ...base, locale: "pt", type: "note", title: undefined, body: "Nota **curta**." }, pt)).toMatchObject({
      label: "#014 · NOTA",
      title: "Nota curta.",
      byline: "Vinícius Albuquerque · 9 min de leitura",
    });
  });

  it("shrinks long titles", () => {
    const short = shareCardModel({ ...base, title: "Short" }, en).titleSize;
    const long = shareCardModel({ ...base, title: "word ".repeat(30) }, en);
    expect(long.titleSize).toBeLessThan(short);
    expect(long.title.length).toBeLessThanOrEqual(120);
  });
});

describe("square cards", () => {
  it("renders a note as plain text with a NOTE chip", () => {
    const model = noteCardModel({ ...base, type: "note", body: "Hot take: **CI** says no.\n\nTwice." }, en);
    expect(model).toMatchObject({ number: "#014", chip: "NOTE", text: "Hot take: CI says no. Twice.", quoted: false });
  });

  it("renders a quote with quotation marks and the post title as chip", () => {
    const model = quoteCardModel(base, "The pipeline is the colleague who never gets tired of saying no.");
    expect(model.quoted).toBe(true);
    expect(model.chip.length).toBeLessThanOrEqual(34);
    expect(model.chip).toBe(model.chip.toUpperCase());
  });

  it("keeps very long text within bounds", () => {
    const model = noteCardModel({ ...base, body: "word ".repeat(200) }, en);
    expect(model.text.length).toBeLessThanOrEqual(300);
    expect(model.textSize).toBe(38);
  });
});

describe("page cards", () => {
  it("has a title and subtitle for every listing page in both languages", () => {
    for (const dict of [en, pt]) {
      for (const name of pageCardNames) {
        const model = pageCardModel(name, dict);
        expect(model.title.length).toBeGreaterThan(0);
        expect(model.subtitle.length).toBeGreaterThan(0);
      }
    }
    expect(pageCardModel("notes", pt).title).toBe("Notas.");
  });
});
