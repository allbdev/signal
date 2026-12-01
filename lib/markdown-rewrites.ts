interface Rewrite {
  source: string;
  destination: string;
  has?: { type: "header"; key: string; value: string }[];
}

const LANG = ":lang(en|pt)";
const PAGE = ":page(posts|notes|devlogs|about)";
const SLUG = ":slug(\\d{3}-[a-z0-9-]+)";

/** Agents that ask for Markdown (`Accept: text/markdown`) get the twin at the page's own URL. */
const wantsMarkdown = [{ type: "header" as const, key: "accept", value: "(?:.*)text/markdown(?:.*)" }];

/**
 * Every page has a Markdown twin under /md. These rewrites also serve it at the page URL plus
 * `.md` (the llms.txt convention) and through content negotiation, without redirecting.
 */
export function markdownRewrites(): Rewrite[] {
  return [
    { source: `/${LANG}.md`, destination: "/md/:lang" },
    { source: `/${LANG}/${PAGE}.md`, destination: "/md/:lang/:page" },
    { source: `/${LANG}/${SLUG}.md`, destination: "/md/:lang/:slug" },
    { source: `/${LANG}`, has: wantsMarkdown, destination: "/md/:lang" },
    { source: `/${LANG}/${PAGE}`, has: wantsMarkdown, destination: "/md/:lang/:page" },
    { source: `/${LANG}/${SLUG}`, has: wantsMarkdown, destination: "/md/:lang/:slug" },
  ];
}
