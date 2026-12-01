import { describe, expect, it } from "vitest";
import { markdownRewrites } from "./markdown-rewrites";

describe("markdownRewrites", () => {
  const rules = markdownRewrites();

  it("maps `.md` URLs to the Markdown twins", () => {
    const plain = rules.filter((r) => !r.has);
    expect(plain.map((r) => [r.source, r.destination])).toEqual([
      ["/:lang(en|pt).md", "/md/:lang"],
      ["/:lang(en|pt)/:page(posts|notes|devlogs|about).md", "/md/:lang/:page"],
      ["/:lang(en|pt)/:slug(\\d{3}-[a-z0-9-]+).md", "/md/:lang/:slug"],
    ]);
  });

  it("negotiates the same pages on `Accept: text/markdown`", () => {
    const negotiated = rules.filter((r) => r.has);
    expect(negotiated).toHaveLength(3);
    for (const rule of negotiated) {
      expect(rule.source.endsWith(".md")).toBe(false);
      const pattern = new RegExp(rule.has![0].value);
      expect(pattern.test("text/markdown, text/html;q=0.9")).toBe(true);
      expect(pattern.test("text/html,application/xhtml+xml")).toBe(false);
    }
  });

  it("only matches numbered transmission slugs, never assets", () => {
    const slug = /^\d{3}-[a-z0-9-]+$/;
    expect(slug.test("014-shipping-a-saas-solo")).toBe(true);
    expect(slug.test("og.png")).toBe(false);
    expect(slug.test("rss.xml")).toBe(false);
  });
});
