import { describe, expect, it } from "vitest";
import { extractPullQuotes, markdownToPlainText, parseCodeMeta, renderMarkdownToHtml } from "./index";

describe("parseCodeMeta", () => {
  it("reads quoted and bare titles", () => {
    expect(parseCodeMeta('title=".github/workflows/ci.yml"')).toEqual({ title: ".github/workflows/ci.yml" });
    expect(parseCodeMeta("title='a b.ts'")).toEqual({ title: "a b.ts" });
    expect(parseCodeMeta("showLineNumbers title=x.ts")).toEqual({ title: "x.ts" });
    expect(parseCodeMeta(undefined)).toEqual({});
    expect(parseCodeMeta("{1,3}")).toEqual({});
  });
});

describe("renderMarkdownToHtml", () => {
  it("renders headings with ids", async () => {
    const html = await renderMarkdownToHtml("## The pipeline is the reviewer");
    expect(html).toContain('<h2 id="the-pipeline-is-the-reviewer">');
  });

  it("turns [!NOTE] blockquotes into callouts without the marker", async () => {
    const html = await renderMarkdownToHtml("> [!NOTE]\n> Smoke runs on preview.");
    expect(html).toContain('<aside data-callout="note">');
    expect(html).toContain("Smoke runs on preview.");
    expect(html).not.toContain("[!NOTE]");
  });

  it("supports TIP and WARNING callouts on the same line", async () => {
    expect(await renderMarkdownToHtml("> [!TIP] Serve the file.")).toContain('data-callout="tip"');
    expect(await renderMarkdownToHtml("> [!warning]\n> Careful.")).toContain('data-callout="warning"');
  });

  it("renders plain blockquotes as standard blockquotes in feeds", async () => {
    const html = await renderMarkdownToHtml("> It's the colleague who never says yes.");
    expect(html).toMatch(/<blockquote>\s*<p>It's the colleague who never says yes.<\/p>\s*<\/blockquote>/);
  });

  it("highlights code and keeps the title and language", async () => {
    const html = await renderMarkdownToHtml('```yaml title="ci.yml"\n# Nothing merges red.\njobs: {}\n```');
    expect(html).toContain('data-title="ci.yml"');
    expect(html).toContain('data-lang="yaml"');
    expect(html).toContain("#8B9CAA"); // comments are grey
    expect(html).not.toContain("data-code="); // raw source is app-only
  });

  it("falls back to plain text for unknown languages", async () => {
    const html = await renderMarkdownToHtml("```brainfuck\n+++\n```");
    expect(html).toContain("+++");
  });

  it("wraps captioned images in a figure", async () => {
    const html = await renderMarkdownToHtml('![Alt text](/images/a.webp "The caption")');
    expect(html).toContain('<figure class="md-figure">');
    expect(html).toContain('alt="Alt text"');
    expect(html).toContain("<figcaption>The caption</figcaption>");
    expect(html).not.toContain('title="The caption"');
  });

  it("opens external links in a new tab safely and leaves internal ones alone", async () => {
    const html = await renderMarkdownToHtml("[ext](https://example.com) and [int](/en/notes)");
    expect(html).toContain('<a href="https://example.com" target="_blank" rel="noopener noreferrer">');
    expect(html).toContain('<a href="/en/notes">');
  });

  it("drops javascript: links and never renders raw HTML", async () => {
    const html = await renderMarkdownToHtml(
      "[x](javascript:alert(1))\n\n<script>alert(1)</script>\n\n<img src=x onerror=alert(1)>",
    );
    expect(html).not.toContain("javascript:");
    expect(html).not.toContain("<script");
    expect(html).not.toContain("onerror");
  });

  it("renders GFM tables", async () => {
    const html = await renderMarkdownToHtml("| a | b |\n| - | - |\n| 1 | 2 |");
    expect(html).toContain("<table>");
    expect(html).toContain("<th>a</th>");
  });
});

describe("extractPullQuotes", () => {
  it("returns plain quotes in order and skips callouts", () => {
    const md = "> First quote.\n\n> [!NOTE]\n> A note.\n\npara\n\n> Second\n> quote **bold**.";
    expect(extractPullQuotes(md)).toEqual(["First quote.", "Second quote bold."]);
  });

  it("returns an empty list when there are none", () => {
    expect(extractPullQuotes("Just text.")).toEqual([]);
  });
});

describe("markdownToPlainText", () => {
  it("keeps paragraphs, lists and code, and strips formatting", () => {
    const md = "TIL: **one** [line](https://x.dev).\n\n```js\nconst a = 1\n```\n\n- a\n- b\n\n1. x\n2. y";
    expect(markdownToPlainText(md)).toBe("TIL: one line.\n\nconst a = 1\n\n- a\n- b\n\n1. x\n2. y");
  });
});
