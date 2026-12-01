import { describe, expect, it } from "vitest";
import type { Transmission } from "@/lib/content/types";
import { buildSitemap } from "./sitemap";

const t = (locale: "en" | "pt", number: number, slug: string) =>
  ({ locale, number, slug, date: "2026-11-24" }) as Transmission;

describe("buildSitemap", () => {
  const map = buildSitemap({ en: [t("en", 14, "014-shipping"), t("en", 15, "015-only-en")], pt: [t("pt", 14, "014-lancando")] });
  const find = (url: string) => map.find((e) => e.url === `https://signal.vinicius-albuquerque.com.br${url}`);

  it("lists listing pages in both languages with alternates", () => {
    expect(find("/pt/notes")?.alternates?.languages).toEqual({
      en: "https://signal.vinicius-albuquerque.com.br/en/notes",
      "pt-BR": "https://signal.vinicius-albuquerque.com.br/pt/notes",
    });
  });

  it("links a transmission to its translation", () => {
    expect(find("/en/014-shipping")).toMatchObject({
      lastModified: "2026-11-24",
      alternates: {
        languages: {
          en: "https://signal.vinicius-albuquerque.com.br/en/014-shipping",
          "pt-BR": "https://signal.vinicius-albuquerque.com.br/pt/014-lancando",
        },
      },
    });
  });

  it("only lists existing languages for untranslated transmissions", () => {
    expect(Object.keys(find("/en/015-only-en")?.alternates?.languages ?? {})).toEqual(["en"]);
  });

  it("has one entry per page", () => {
    expect(map).toHaveLength(5 * 2 + 3);
  });
});
