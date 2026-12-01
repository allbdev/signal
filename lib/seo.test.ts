import { describe, expect, it } from "vitest";
import { routes } from "./routes";
import { localeAlternates, pageMetadata, transmissionAlternates } from "./seo";

describe("alternates", () => {
  it("swaps the locale prefix for listing pages", () => {
    expect(localeAlternates(routes.notes)).toEqual({ en: "/en/notes", pt: "/pt/notes" });
  });

  it("links a transmission to its translated slug", () => {
    expect(
      transmissionAlternates({ locale: "en", slug: "014-shipping" }, { locale: "pt", slug: "014-lancando" }),
    ).toEqual({ en: "/en/014-shipping", pt: "/pt/014-lancando" });
  });

  it("falls back to the other language's home when there is no translation", () => {
    expect(transmissionAlternates({ locale: "pt", slug: "015-so-pt" }, undefined)).toEqual({
      pt: "/pt/015-so-pt",
      en: "/en",
    });
  });
});

describe("pageMetadata", () => {
  const base = {
    locale: "pt" as const,
    title: "Notas",
    description: "d",
    path: "/pt/notes",
    alternates: { en: "/en/notes", pt: "/pt/notes" },
    image: "/pt/og/notes.png",
  };

  it("sets canonical, hreflang and OpenGraph", () => {
    const meta = pageMetadata(base);
    expect(meta.alternates?.canonical).toBe("/pt/notes");
    expect(meta.alternates?.languages).toEqual({ en: "/en/notes", "pt-BR": "/pt/notes", "x-default": "/en/notes" });
    expect(meta.alternates?.types).toEqual({
      "application/rss+xml": [{ url: "/pt/rss.xml", title: "Signal (Português)" }],
    });
    expect(meta.openGraph).toMatchObject({
      type: "website",
      locale: "pt_BR",
      url: "https://signal.vinicius-albuquerque.com.br/pt/notes",
    });
  });

  it("advertises the Markdown twin next to the RSS feed", () => {
    expect(pageMetadata({ ...base, markdown: "/md/pt/notes" }).alternates?.types).toMatchObject({
      "text/markdown": "/md/pt/notes",
      "application/rss+xml": [{ url: "/pt/rss.xml" }],
    });
    expect(pageMetadata(base).alternates?.types).not.toHaveProperty("text/markdown");
  });

  it("omits hreflang when the page is not translated", () => {
    expect(pageMetadata({ ...base, translated: false }).alternates?.languages).toEqual({});
  });

  it("marks articles with their publish date", () => {
    const meta = pageMetadata({ ...base, article: { publishedTime: "2026-11-24", tags: ["saas"] } });
    expect(meta.openGraph).toMatchObject({ type: "article", publishedTime: "2026-11-24", tags: ["saas"] });
  });
});
