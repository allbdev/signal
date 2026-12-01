import { describe, expect, it } from "vitest";
import type { Transmission } from "@/lib/content/types";
import en from "@/lib/i18n/dictionaries/en";
import pt from "@/lib/i18n/dictionaries/pt";
import { collectionJsonLd, profileJsonLd, serializeJsonLd, transmissionJsonLd, websiteJsonLd } from "./structured-data";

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
  tags: ["saas", "ci"],
  draft: false,
  body: "Body.",
  readingMinutes: 7,
};

type Graph = { "@graph": Record<string, unknown>[] };
const node = (data: unknown, type: string) => (data as Graph)["@graph"].find((n) => n["@type"] === type)!;

describe("serializeJsonLd", () => {
  it("escapes characters that could close the script tag", () => {
    const json = serializeJsonLd({ name: "</script><script>alert(1)</script> & co" });
    expect(json).not.toContain("<");
    expect(json).not.toContain(">");
    expect(JSON.parse(json)).toEqual({ name: "</script><script>alert(1)</script> & co" });
  });
});

describe("websiteJsonLd", () => {
  it("describes the site, the localized blog and the author", () => {
    const data = websiteJsonLd("pt", pt);
    expect(data["@context"]).toBe("https://schema.org");
    expect(node(data, "WebSite")).toMatchObject({ url: base, name: "signal" });
    expect(node(data, "Blog")).toMatchObject({ url: `${base}/pt`, inLanguage: "pt-BR", name: pt.feed.title });
    expect(node(data, "Person")).toMatchObject({ name: "Vinícius Albuquerque", sameAs: expect.arrayContaining(["https://github.com/allbdev"]) });
  });
});

describe("transmissionJsonLd", () => {
  const data = transmissionJsonLd(post, en);

  it("marks a transmission up as a blog posting with its share image and Markdown twin", () => {
    expect(node(data, "BlogPosting")).toMatchObject({
      url: `${base}/en/014-shipping`,
      headline: "Shipping solo",
      description: "The pipeline is the reviewer.",
      datePublished: "2026-11-24",
      inLanguage: "en",
      image: `${base}/en/014-shipping/og.png`,
      keywords: ["saas", "ci"],
      encoding: { contentUrl: `${base}/md/en/014-shipping` },
    });
  });

  it("adds a breadcrumb through the transmission's section", () => {
    const crumbs = node(data, "BreadcrumbList").itemListElement as { name: string; item: string }[];
    expect(crumbs.map((c) => c.item)).toEqual([`${base}/en`, `${base}/en/posts`, `${base}/en/014-shipping`]);
    const noteCrumbs = node(transmissionJsonLd({ ...post, type: "note", title: undefined }, en), "BreadcrumbList")
      .itemListElement as { name: string }[];
    expect(noteCrumbs[1].name).toBe("Notes");
    expect(noteCrumbs[2].name.startsWith("Note #014")).toBe(true);
  });
});

describe("collectionJsonLd", () => {
  it("lists every item in order", () => {
    const data = collectionJsonLd("en", { name: "Posts", description: "d", path: "/en/posts", items: [post], dict: en });
    expect(data).toMatchObject({
      "@type": "CollectionPage",
      url: `${base}/en/posts`,
      mainEntity: { numberOfItems: 1, itemListElement: [{ position: 1, url: `${base}/en/014-shipping`, name: "Shipping solo" }] },
    });
  });
});

describe("profileJsonLd", () => {
  it("puts the author at the centre of the about page", () => {
    expect(profileJsonLd("en", en)).toMatchObject({
      "@type": "ProfilePage",
      url: `${base}/en/about`,
      mainEntity: { "@type": "Person", jobTitle: en.about.role },
    });
  });
});
