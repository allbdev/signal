import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { adjacent, groupSeries, paginate, published, sortTransmissions, todayIn, topTags, validateCollection } from "./collection";
import { loadLocale } from "./index";
import { countWords, parseFilename, parseSeries, parseTransmission, readingMinutes } from "./parse";
import type { Series, Transmission } from "./types";

const post = (fm: string, body = "Hello world.") => `---\n${fm}\n---\n\n${body}\n`;

function t(partial: Partial<Transmission> & { number: number }): Transmission {
  return {
    locale: "en",
    slug: `${String(partial.number).padStart(3, "0")}-x`,
    type: "post",
    title: "T",
    date: "2026-01-01",
    tldr: [],
    tags: [],
      body: "b",
    readingMinutes: 1,
    ...partial,
  };
}

const series = (id: string, order = 0): Series => ({
  locale: "en",
  id,
  title: id,
  status: "in-development",
  description: "",
  order,
});

describe("parseFilename", () => {
  it("splits number and slug", () => {
    expect(parseFilename("014-shipping-a-saas-solo.md")).toEqual({ number: 14, slug: "014-shipping-a-saas-solo" });
  });

  it("rejects bad names", () => {
    expect(() => parseFilename("14-short.md")).toThrow();
    expect(() => parseFilename("014_Bad Slug.md")).toThrow();
    expect(() => parseFilename("014-post.mdx")).toThrow();
  });
});

describe("reading time", () => {
  it("counts words, not markdown syntax or link URLs", () => {
    expect(countWords("## Hello **world** [link text](https://example.com/a-b-c)")).toBe(4);
    expect(countWords("- one\n- two\n\n> three")).toBe(3);
  });

  it("uses ~220 words per minute with a one minute floor", () => {
    expect(readingMinutes("word ".repeat(10))).toBe(1);
    expect(readingMinutes("word ".repeat(220 * 9))).toBe(9);
    expect(readingMinutes("word ".repeat(220 * 5 + 120))).toBe(6);
  });
});

describe("parseTransmission", () => {
  it("parses a post and normalises YAML dates and tags", () => {
    const raw = post(
      "number: 14\ntype: post\ntitle: Shipping solo\ndate: 2026-11-24\ntags: engineering, saas\ntldr:\n  - one",
    );
    const result = parseTransmission(raw, "014-shipping-solo.md", "en");
    expect(result).toMatchObject({
      number: 14,
      slug: "014-shipping-solo",
      type: "post",
      date: "2026-11-24",
      tags: ["engineering", "saas"],
      tldr: ["one"],
        body: "Hello world.",
      readingMinutes: 1,
      locale: "en",
    });
  });

  it("allows notes without a title", () => {
    const note = parseTransmission(post("number: 12\ntype: note\ndate: 2026-11-03"), "012-ci.md", "pt");
    expect(note.title).toBeUndefined();
    expect(note.locale).toBe("pt");
  });

  it("requires a title for posts and devlogs", () => {
    expect(() => parseTransmission(post("number: 1\ntype: post\ndate: 2026-01-01"), "001-a.md", "en")).toThrow(/title/);
  });

  it("requires series and part for devlogs, and only for devlogs", () => {
    expect(() =>
      parseTransmission(post("number: 1\ntype: devlog\ntitle: A\ndate: 2026-01-01"), "001-a.md", "en"),
    ).toThrow(/series/);
    expect(() =>
      parseTransmission(post("number: 1\ntype: post\ntitle: A\ndate: 2026-01-01\nseries: x\npart: 1"), "001-a.md", "en"),
    ).toThrow(/series/);
  });

  it("rejects a number that does not match the filename", () => {
    expect(() => parseTransmission(post("number: 2\ntype: note\ndate: 2026-01-01"), "001-a.md", "en")).toThrow(
      /does not match/,
    );
  });

  it("rejects unknown fields, invalid dates, relative covers and missing alt text", () => {
    const base = "number: 1\ntype: note\ndate: 2026-01-01";
    expect(() => parseTransmission(post(`${base}\nauthor: me`), "001-a.md", "en")).toThrow(/author/);
    expect(() => parseTransmission(post("number: 1\ntype: note\ndate: 2026/01/01"), "001-a.md", "en")).toThrow(/date/);
    expect(() => parseTransmission(post(`${base}\ncover: ./x.webp\ncoverAlt: x`), "001-a.md", "en")).toThrow(/image/);
    expect(() => parseTransmission(post(`${base}\ncover: /x.webp`), "001-a.md", "en")).toThrow(/coverAlt/);
  });

  it("rejects an empty body", () => {
    expect(() => parseTransmission("---\nnumber: 1\ntype: note\ndate: 2026-01-01\n---\n", "001-a.md", "en")).toThrow(
      /empty/,
    );
  });
});

describe("parseSeries", () => {
  it("uses the filename as id and the body as description", () => {
    const s = parseSeries("---\ntitle: Dig\nstatus: shipped\norder: 2\n---\nA game.\n", "dig.md", "en");
    expect(s).toMatchObject({ id: "dig", title: "Dig", status: "shipped", order: 2, description: "A game." });
  });

  it("rejects unknown statuses", () => {
    expect(() => parseSeries("---\ntitle: Dig\nstatus: done\n---\n", "dig.md", "en")).toThrow();
  });
});

describe("collection helpers", () => {
  it("sorts newest first", () => {
    const items = [t({ number: 1 }), t({ number: 3 }), t({ number: 2 })];
    expect(sortTransmissions(items).map((i) => i.number)).toEqual([3, 2, 1]);
  });

  it("publishes transmissions dated today or earlier and holds back later ones", () => {
    const items = [
      t({ number: 1, date: "2026-12-03" }),
      t({ number: 2, date: "2026-12-04" }),
      t({ number: 3, date: "2026-12-05" }),
      t({ number: 4, date: "2027-01-01" }),
    ];
    expect(published(items, "2026-12-04").map((i) => i.number)).toEqual([1, 2]);
    expect(published(items, "2027-01-01").map((i) => i.number)).toEqual([1, 2, 3, 4]);
  });

  it("reads today's date in the publishing time zone, not UTC", () => {
    // 02:30 UTC on Dec 5 is still Dec 4 in São Paulo (UTC-3).
    const now = new Date("2026-12-05T02:30:00Z");
    expect(todayIn("America/Sao_Paulo", now)).toBe("2026-12-04");
    expect(todayIn("UTC", now)).toBe("2026-12-05");
    expect(todayIn("America/Sao_Paulo", new Date("2026-12-05T03:00:00Z"))).toBe("2026-12-05");
  });

  it("validates duplicate numbers, unknown series, duplicate parts and dangling relations", () => {
    expect(() => validateCollection([t({ number: 1 }), t({ number: 1, slug: "001-y" })], [])).toThrow(/reuses/);
    expect(() => validateCollection([t({ number: 1, type: "devlog", series: "dig", part: 1 })], [])).toThrow(
      /unknown series/,
    );
    expect(() =>
      validateCollection(
        [t({ number: 1, type: "devlog", series: "dig", part: 1 }), t({ number: 2, type: "devlog", series: "dig", part: 1 })],
        [series("dig")],
      ),
    ).toThrow(/both part 1/);
    expect(() => validateCollection([t({ number: 1, related: 9 })], [])).toThrow(/missing/);
    expect(() => validateCollection([t({ number: 1, related: 1 })], [])).toThrow(/itself/);
    expect(() => validateCollection([t({ number: 1 }), t({ number: 2, related: 1 })], [])).not.toThrow();
  });

  it("finds previous and next by number", () => {
    const items = [t({ number: 5 }), t({ number: 1 }), t({ number: 3 })];
    expect(adjacent(items, 3).previous?.number).toBe(1);
    expect(adjacent(items, 3).next?.number).toBe(5);
    expect(adjacent(items, 5).next).toBeUndefined();
    expect(adjacent(items, 1).previous).toBeUndefined();
    expect(adjacent(items, 4)).toEqual({ previous: undefined, next: undefined });
  });

  it("groups devlog parts into series ordered by part, with last update date", () => {
    const items = [
      t({ number: 11, type: "devlog", series: "dig", part: 2, date: "2026-10-14" }),
      t({ number: 6, type: "devlog", series: "dig", part: 1, date: "2026-09-02" }),
      t({ number: 7 }),
    ];
    const grouped = groupSeries([series("signal", 2), series("dig", 1)], items);
    expect(grouped.map((s) => s.id)).toEqual(["dig", "signal"]);
    expect(grouped[0].parts.map((p) => p.part)).toEqual([1, 2]);
    expect(grouped[0].updated).toBe("2026-10-14");
    expect(grouped[1].parts).toEqual([]);
    expect(grouped[1].updated).toBeUndefined();
  });

  it("paginates with 1-based pages", () => {
    const items = Array.from({ length: 7 }, (_, i) => i);
    expect(paginate(items, 1, 3)).toEqual({ items: [0, 1, 2], page: 1, totalPages: 3, totalItems: 7 });
    expect(paginate(items, 3, 3).items).toEqual([6]);
    expect(paginate(items, 4, 3).items).toEqual([]);
    expect(paginate(items, 0, 3).items).toEqual([]);
    expect(paginate([], 1, 3).totalPages).toBe(1);
    expect(() => paginate(items, 1, 0)).toThrow();
  });

  it("ranks tags by frequency", () => {
    const items = [t({ number: 1, tags: ["ai", "frontend"] }), t({ number: 2, tags: ["frontend"] })];
    expect(topTags(items)).toEqual(["frontend", "ai"]);
  });
});

describe("loadLocale", () => {
  it("reads transmissions and series from disk, newest first, holding back scheduled ones", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "signal-content-"));
    fs.mkdirSync(path.join(dir, "en", "series"), { recursive: true });
    fs.writeFileSync(path.join(dir, "en", "series", "dig.md"), "---\ntitle: Dig\nstatus: shipped\n---\nGame.");
    fs.writeFileSync(path.join(dir, "en", "001-a.md"), post("number: 1\ntype: note\ndate: 2026-01-01"));
    fs.writeFileSync(
      path.join(dir, "en", "002-b.md"),
      post("number: 2\ntype: devlog\ntitle: B\ndate: 2026-01-02\nseries: dig\npart: 1"),
    );
    fs.writeFileSync(path.join(dir, "en", "003-c.md"), post("number: 3\ntype: note\ndate: 2026-01-03"));
    fs.writeFileSync(path.join(dir, "en", "README.txt"), "ignored");

    const { transmissions, series: s } = loadLocale("en", dir, "2026-01-02");
    expect(transmissions.map((x) => x.number)).toEqual([2, 1]);
    expect(s.map((x) => x.id)).toEqual(["dig"]);
    expect(loadLocale("en", dir, null).transmissions.map((x) => x.number)).toEqual([3, 2, 1]);
    fs.rmSync(dir, { recursive: true });
  });
});
