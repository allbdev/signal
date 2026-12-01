import { describe, expect, it } from "vitest";
import type { Transmission } from "@/lib/content/types";
import en from "@/lib/i18n/dictionaries/en";
import pt from "@/lib/i18n/dictionaries/pt";
import { buildLlmsFullTxt, buildLlmsTxt, buildRss, cdata, displayTitle, escapeXml, rssDate, transmissionMarkdown } from "./feeds";

const post: Transmission = {
  locale: "en",
  number: 14,
  slug: "014-shipping",
  type: "post",
  title: "Ship & <test>",
  date: "2026-11-24",
  excerpt: "Excerpt",
  tldr: ["One", "Two"],
  tags: ["saas"],
  draft: false,
  body: "Body text.",
  readingMinutes: 1,
};
const note: Transmission = { ...post, number: 12, slug: "012-note", type: "note", title: undefined, excerpt: undefined, tldr: [], body: "A **short** note." };

describe("xml helpers", () => {
  it("escapes markup characters", () => {
    expect(escapeXml(`<a href="x">Tom & 'Jerry'</a>`)).toBe("&lt;a href=&quot;x&quot;&gt;Tom &amp; &apos;Jerry&apos;&lt;/a&gt;");
  });

  it("keeps CDATA sections closed only at the end", () => {
    expect(cdata("a]]>b")).toBe("<![CDATA[a]]]]><![CDATA[>b]]>");
  });

  it("formats RSS dates in UTC", () => {
    expect(rssDate("2026-11-24")).toBe("Tue, 24 Nov 2026 00:00:00 GMT");
  });
});

describe("displayTitle", () => {
  it("uses the title, or a numbered excerpt for notes", () => {
    expect(displayTitle(post, en)).toBe("Ship & <test>");
    expect(displayTitle(note, en)).toBe("Note #012: A short note.");
    expect(displayTitle({ ...note, locale: "pt" }, pt)).toBe("Nota #012: A short note.");
  });
});

describe("buildRss", () => {
  const xml = buildRss("en", en, [{ transmission: post, html: "<p>Body</p>" }, { transmission: note, html: "<p>n</p>" }]);

  it("describes the channel with self link and language", () => {
    expect(xml).toContain("<language>en</language>");
    expect(xml).toContain('<atom:link href="https://signal.vinicius-albuquerque.com.br/en/rss.xml" rel="self"');
    expect(xml).toContain("<lastBuildDate>Tue, 24 Nov 2026 00:00:00 GMT</lastBuildDate>");
  });

  it("emits escaped items with full HTML content and categories", () => {
    expect(xml).toContain("<title>Ship &amp; &lt;test&gt;</title>");
    expect(xml).toContain("<guid isPermaLink=\"true\">https://signal.vinicius-albuquerque.com.br/en/014-shipping</guid>");
    expect(xml).toContain("<content:encoded><![CDATA[<p>Body</p>]]></content:encoded>");
    expect(xml).toContain("<category>Post</category>");
    expect(xml).toContain("<category>saas</category>");
    expect(xml.match(/<item>/g)).toHaveLength(2);
  });

  it("is valid for an empty feed", () => {
    expect(buildRss("pt", pt, [])).toContain("<language>pt-BR</language>");
  });
});

describe("transmissionMarkdown", () => {
  it("adds a title, metadata, excerpt and takeaways before the body", () => {
    const md = transmissionMarkdown(post, en);
    expect(md.startsWith("# Ship & <test>\n")).toBe(true);
    expect(md).toContain("- Post #014");
    expect(md).toContain("- https://signal.vinicius-albuquerque.com.br/en/014-shipping");
    expect(md).toContain("> Excerpt");
    expect(md).toContain("## Key takeaways\n\n1. One\n2. Two");
    expect(md.trimEnd().endsWith("Body text.")).toBe(true);
  });

  it("mentions the series for devlogs", () => {
    const md = transmissionMarkdown({ ...post, type: "devlog", series: "dig", part: 2 }, en, {
      locale: "en",
      id: "dig",
      title: "Dig",
      status: "in-development",
      description: "",
      order: 0,
      parts: [],
    });
    expect(md).toContain("- Dig, part 2");
  });
});

describe("buildLlmsTxt", () => {
  it("indexes every Markdown twin per language", () => {
    const txt = buildLlmsTxt([
      { locale: "en", dict: en, items: [post] },
      { locale: "pt", dict: pt, items: [{ ...note, locale: "pt" }] },
    ]);
    expect(txt.startsWith("# Signal\n")).toBe(true);
    expect(txt).toContain("- [Ship & <test>](https://signal.vinicius-albuquerque.com.br/md/en/014-shipping): Excerpt");
    expect(txt).toContain("](https://signal.vinicius-albuquerque.com.br/md/pt/012-note)");
    expect(txt).toContain("## Signal (Português)");
    expect(txt).toContain("RSS: https://signal.vinicius-albuquerque.com.br/pt/rss.xml");
  });
  it("links the listing pages and the full-text file", () => {
    const txt = buildLlmsTxt([{ locale: "en", dict: en, items: [post] }]);
    expect(txt).toContain("](https://signal.vinicius-albuquerque.com.br/md/en): ");
    expect(txt).toContain("- [Posts](https://signal.vinicius-albuquerque.com.br/md/en/posts): ");
    expect(txt).toContain("- [About](https://signal.vinicius-albuquerque.com.br/md/en/about): ");
    expect(txt).toContain("https://signal.vinicius-albuquerque.com.br/llms-full.txt");
  });
});

describe("buildLlmsFullTxt", () => {
  it("concatenates every Markdown twin in both languages", () => {
    const txt = buildLlmsFullTxt([
      { locale: "en", dict: en, items: [post, note], seriesOf: () => undefined },
      { locale: "pt", dict: pt, items: [{ ...note, locale: "pt" }], seriesOf: () => undefined },
    ]);
    expect(txt.startsWith("# Signal\n")).toBe(true);
    expect(txt.match(/^---$/gm)).toHaveLength(3);
    expect(txt).toContain("# Ship & <test>\n");
    expect(txt).toContain("Body text.");
    expect(txt).toContain("# Nota #012: A short note.");
  });
});
