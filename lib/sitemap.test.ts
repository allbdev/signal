import { describe, expect, it } from "vitest";
import type { Transmission } from "@/lib/content/types";
import { buildSitemap } from "./sitemap";

const base = "https://signal.vinicius-albuquerque.com.br";
const t = (locale: "en" | "pt", number: number, slug: string, extra: Partial<Transmission> = {}) =>
  ({ locale, number, slug, date: "2026-11-24", type: "post", ...extra }) as Transmission;

describe("buildSitemap", () => {
  const map = buildSitemap({
    en: [t("en", 15, "015-only-en", { type: "note", date: "2026-12-01" }), t("en", 14, "014-shipping", { cover: "/images/a.webp" })],
    pt: [t("pt", 14, "014-lancando")],
  });
  const find = (url: string) => map.find((e) => e.url === `${base}${url}`);

  it("lists listing pages in both languages with alternates and x-default", () => {
    expect(find("/pt/notes")?.alternates?.languages).toEqual({
      en: `${base}/en/notes`,
      "pt-BR": `${base}/pt/notes`,
      "x-default": `${base}/en/notes`,
    });
  });

  it("dates listing pages by their newest content", () => {
    expect(find("/en")?.lastModified).toBe("2026-12-01");
    expect(find("/en/notes")?.lastModified).toBe("2026-12-01");
    expect(find("/en/posts")?.lastModified).toBe("2026-11-24");
    expect(find("/pt/notes")?.lastModified).toBeUndefined();
  });

  it("links a transmission to its translation", () => {
    expect(find("/en/014-shipping")).toMatchObject({
      lastModified: "2026-11-24",
      alternates: {
        languages: {
          en: `${base}/en/014-shipping`,
          "pt-BR": `${base}/pt/014-lancando`,
          "x-default": `${base}/en/014-shipping`,
        },
      },
    });
  });

  it("lists the share card and cover as images", () => {
    expect(find("/en/014-shipping")?.images).toEqual([`${base}/en/014-shipping/og.png`, `${base}/images/a.webp`]);
    expect(find("/pt/014-lancando")?.images).toEqual([`${base}/pt/014-lancando/og.png`]);
  });

  it("only lists existing languages for untranslated transmissions", () => {
    expect(Object.keys(find("/en/015-only-en")?.alternates?.languages ?? {})).toEqual(["en", "x-default"]);
  });

  it("has one entry per page when nothing is paginated", () => {
    expect(map).toHaveLength(5 * 2 + 3);
  });

  it("adds the extra pages of paginated listings", () => {
    const many = Array.from({ length: 21 }, (_, i) => t("en", 30 - i, `0${30 - i}-n`, { type: "note" }));
    const big = buildSitemap({ en: many, pt: [] });
    const urls = big.map((e) => e.url);
    // 20 items after the hero at 9 per page → home pages 2 and 3; 21 notes at 10 per page → notes pages 2 and 3.
    expect(urls).toEqual(expect.arrayContaining([`${base}/en/page/2`, `${base}/en/page/3`, `${base}/en/notes/page/3`]));
    expect(urls).not.toContain(`${base}/en/page/4`);
    expect(urls).not.toContain(`${base}/en/notes/page/4`);
    expect(urls.filter((u) => u.startsWith(`${base}/pt/page`))).toEqual([]);
  });
});
