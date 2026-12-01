import { describe, expect, it } from "vitest";
import { contentSecurityPolicy, securityHeaders } from "./security-headers";

const directives = Object.fromEntries(
  contentSecurityPolicy.split("; ").map((d) => {
    const [name, ...values] = d.split(" ");
    return [name, values];
  }),
);

describe("security headers", () => {
  it("blocks framing, plugins and base-tag hijacking", () => {
    expect(directives["frame-ancestors"]).toEqual(["'none'"]);
    expect(directives["object-src"]).toEqual(["'none'"]);
    expect(directives["base-uri"]).toEqual(["'self'"]);
  });

  it("only loads scripts, fonts and data from this origin", () => {
    expect(directives["default-src"]).toEqual(["'self'"]);
    expect(directives["script-src"]).not.toContain("'unsafe-eval'");
    expect(directives["script-src"].some((v: string) => v.startsWith("http"))).toBe(false);
    expect(directives["font-src"]).toEqual(["'self'"]);
    expect(directives["connect-src"]).toEqual(["'self'"]);
  });

  it("sends the standard hardening headers", () => {
    const keys = securityHeaders.map((h) => h.key);
    expect(keys).toEqual(
      expect.arrayContaining([
        "Content-Security-Policy",
        "Strict-Transport-Security",
        "X-Content-Type-Options",
        "X-Frame-Options",
        "Referrer-Policy",
        "Permissions-Policy",
      ]),
    );
  });
});
