import { describe as group, expect, it } from "vitest";
import { absoluteUrl, routes } from "./routes";
import { describe, fitFontSize, linkedInShareUrl, noteLinkedInText, postLinkedInText, truncate } from "./social";

const t = { locale: "en" as const, slug: "014-shipping" };

group("routes", () => {
  it("builds every public path", () => {
    expect(routes.transmission(t)).toBe("/en/014-shipping");
    expect(routes.markdown(t)).toBe("/md/en/014-shipping");
    expect(routes.ogImage(t)).toBe("/en/014-shipping/og.png");
    expect(routes.noteCard(t)).toBe("/en/014-shipping/card.png");
    expect(routes.quoteCard(t, 0)).toBe("/en/014-shipping/quote/0/card.png");
    expect(routes.rss("pt")).toBe("/pt/rss.xml");
  });

  it("keeps page 1 on the canonical URL", () => {
    expect(routes.homePage("en", 1)).toBe("/en");
    expect(routes.homePage("en", 2)).toBe("/en/page/2");
    expect(routes.notesPage("pt", 1)).toBe("/pt/notes");
    expect(routes.notesPage("pt", 3)).toBe("/pt/notes/page/3");
  });

  it("makes absolute URLs on the production domain", () => {
    expect(absoluteUrl("/en/notes")).toBe("https://signal.vinicius-albuquerque.com.br/en/notes");
  });
});

group("LinkedIn helpers", () => {
  it("encodes the shared URL", () => {
    expect(linkedInShareUrl("https://a.dev/en/x?y=1")).toBe(
      "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fa.dev%2Fen%2Fx%3Fy%3D1",
    );
  });

  it("copies a note as plain text followed by its permalink", () => {
    expect(noteLinkedInText({ body: "Hot **take**: CI says [no](https://x.dev)." }, "https://s.dev/en/012-ci")).toBe(
      "Hot take: CI says no.\n\nhttps://s.dev/en/012-ci",
    );
  });

  it("copies the linkedin field of a post, falling back to title and excerpt", () => {
    expect(postLinkedInText({ linkedin: "Short version\n", title: "T" }, "https://u")).toBe("Short version\n\nhttps://u");
    expect(postLinkedInText({ title: "Title", excerpt: "Excerpt" }, "https://u")).toBe("Title\n\nExcerpt\n\nhttps://u");
    expect(postLinkedInText({ title: "Title" }, "https://u")).toBe("Title\n\nhttps://u");
  });
});

group("card text helpers", () => {
  it("truncates on word boundaries", () => {
    expect(truncate("short", 10)).toBe("short");
    expect(truncate("the quick brown fox jumps", 16)).toBe("the quick brown…");
    expect(truncate("a, b, c, d, e, f, g", 9)).toBe("a, b, c…");
    expect(truncate("x".repeat(20), 10)).toBe(`${"x".repeat(9)}…`);
  });

  it("shrinks the font as text grows", () => {
    const steps = [[60, 80], [120, 64]] as const;
    expect(fitFontSize("a".repeat(40), steps, 48)).toBe(80);
    expect(fitFontSize("a".repeat(100), steps, 48)).toBe(64);
    expect(fitFontSize("a".repeat(500), steps, 48)).toBe(48);
  });

  it("describes notes by their body and posts by their excerpt", () => {
    expect(describe({ excerpt: "An excerpt", body: "Body" })).toBe("An excerpt");
    expect(describe({ body: "**Bold** note text." })).toBe("Bold note text.");
  });
});
