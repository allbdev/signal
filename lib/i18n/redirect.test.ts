import { describe, expect, it } from "vitest";
import { localeRedirect } from "./redirect";

describe("localeRedirect", () => {
  it("sends the root to the browser's language", () => {
    expect(localeRedirect("/", "pt-BR,pt;q=0.9")).toBe("/pt");
    expect(localeRedirect("/", "en-US")).toBe("/en");
    expect(localeRedirect("/", null)).toBe("/en");
  });

  it("prefixes unlocalised pages and drops trailing slashes", () => {
    expect(localeRedirect("/notes", "pt")).toBe("/pt/notes");
    expect(localeRedirect("/devlogs/", "en")).toBe("/en/devlogs");
  });

  it("leaves localised paths alone", () => {
    expect(localeRedirect("/en/notes", "pt")).toBeNull();
    expect(localeRedirect("/pt", "en")).toBeNull();
  });

  it("leaves machine-readable and static paths alone", () => {
    for (const path of ["/md/en/014-x", "/md/pt", "/llms.txt", "/llms-full.txt", "/en.md", "/sitemap.xml", "/robots.txt", "/icon.svg", "/images/a.webp", "/_next/static/x.js", "/favicon.ico", "/apple-touch-icon.png"]) {
      expect(localeRedirect(path, "pt"), path).toBeNull();
    }
  });

  it("never produces a protocol-relative or off-site target", () => {
    for (const path of ["//evil.com", "/\\evil.com", "///evil.com/x", "/%2F%2Fevil.com"]) {
      const target = localeRedirect(path, "en");
      // null means "no redirect" (served or 404'd as is), which is also safe.
      if (target !== null) expect(target, path).toMatch(/^\/(en|pt)(\/|$)/);
    }
    expect(localeRedirect("//evil.com/notes", "en")).toBe("/en//evil.com/notes");
  });
});
