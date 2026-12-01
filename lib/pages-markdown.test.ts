import { describe, expect, it } from "vitest";
import type { SeriesWithParts, Transmission } from "@/lib/content/types";
import en from "@/lib/i18n/dictionaries/en";
import pt from "@/lib/i18n/dictionaries/pt";
import {
  aboutMarkdown,
  devlogsMarkdown,
  homeMarkdown,
  isMarkdownPage,
  listingMarkdown,
} from "./pages-markdown";

const base = "https://signal.vinicius-albuquerque.com.br";

const post: Transmission = {
  locale: "en",
  number: 14,
  slug: "014-shipping",
  type: "post",
  title: "Shipping solo",
  date: "2026-11-24",
  excerpt: "The pipeline is the reviewer.",
  tldr: [],
  tags: ["saas"],
  draft: false,
  body: "Long body.",
  readingMinutes: 7,
};
const note: Transmission = { ...post, number: 15, slug: "015-note", type: "note", title: undefined, excerpt: undefined, body: "A **short** note.", readingMinutes: 1, tags: [] };
const devlog: Transmission = { ...post, number: 6, slug: "006-dig", type: "devlog", title: "Dig to Japan", series: "dig", part: 1 };

describe("isMarkdownPage", () => {
  it("accepts listing pages and rejects transmission slugs", () => {
    expect(isMarkdownPage("posts")).toBe(true);
    expect(isMarkdownPage("about")).toBe(true);
    expect(isMarkdownPage("014-shipping")).toBe(false);
  });
});

describe("homeMarkdown", () => {
  const md = homeMarkdown("en", en, [note, post]);

  it("starts with the site title, summary and the translated home page", () => {
    expect(md.startsWith(`# ${en.meta.homeTitle}\n\n> ${en.meta.siteDescription}\n`)).toBe(true);
    expect(md).toContain(`- HTML: ${base}/en`);
    expect(md).toContain(`- Português: ${base}/pt`);
  });

  it("links the other Markdown pages and every transmission, newest first", () => {
    expect(md).toContain(`- Posts: ${base}/md/en/posts`);
    expect(md).toContain(`- RSS: ${base}/en/rss.xml`);
    expect(md).toContain("# Transmissions (2 total)");
    expect(md.indexOf("015 ·")).toBeLessThan(md.indexOf("014 ·"));
    expect(md).toContain(`## [#014 · Shipping solo](${base}/md/en/014-shipping)`);
    expect(md).toContain("Post · 2026-11-24 · 7 min · saas");
  });
});

describe("listingMarkdown", () => {
  it("summarises posts", () => {
    const md = listingMarkdown("en", en, "posts", [post]);
    expect(md.startsWith("# Posts\n")).toBe(true);
    expect(md).toContain("The pipeline is the reviewer.");
    expect(md).not.toContain("Long body.");
  });

  it("includes notes in full and translates the labels", () => {
    const md = listingMarkdown("pt", pt, "notes", [{ ...note, locale: "pt" }]);
    expect(md.startsWith(`# ${pt.notes.title}\n`)).toBe(true);
    expect(md).toContain("A **short** note.");
    expect(md).toContain(`- English: ${base}/en/notes`);
  });

  it("says so when the list is empty", () => {
    expect(listingMarkdown("en", en, "posts", [])).toContain(en.posts.empty);
  });
});

describe("devlogsMarkdown", () => {
  const series: SeriesWithParts = {
    locale: "en",
    id: "dig",
    title: "Dig to Japan",
    status: "in-development",
    description: "A game about digging.",
    nextPart: "The way back",
    order: 0,
    parts: [devlog],
  };

  it("lists each series with status, parts and the next part", () => {
    const md = devlogsMarkdown("en", en, [series]);
    expect(md).toContain("## Dig to Japan (In development)");
    expect(md).toContain(`- [Part 1: Dig to Japan](${base}/md/en/006-dig) · 2026-11-24`);
    expect(md).toContain("- next: The way back");
  });
});

describe("aboutMarkdown", () => {
  it("covers the bio, facts and public contact links in both languages", () => {
    const md = aboutMarkdown("en", en);
    expect(md).toContain(`## ${en.about.whyTitle}`);
    expect(md).toContain(`- **${en.about.facts[0].label}:** ${en.about.facts[0].value}`);
    expect(md).toContain("- GitHub: https://github.com/allbdev");
    expect(md).not.toContain("mailto:");
    expect(aboutMarkdown("pt", pt)).toContain(`## ${pt.about.whyTitle}`);
  });
});
