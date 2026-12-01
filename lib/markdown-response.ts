import { localeTags, type Locale } from "@/lib/i18n/config";
import { absoluteUrl } from "./routes";

/**
 * Headers for a Markdown twin: Markdown content type, its language, and a canonical
 * link to the HTML page so search engines credit that page instead of the copy.
 */
export function markdownHeaders(locale: Locale, htmlPath: string): Record<string, string> {
  return {
    "Content-Type": "text/markdown; charset=utf-8",
    "Content-Language": localeTags[locale],
    Link: `<${absoluteUrl(htmlPath)}>; rel="canonical"`,
  };
}

export function markdownResponse(body: string, locale: Locale, htmlPath: string): Response {
  return new Response(body, { headers: markdownHeaders(locale, htmlPath) });
}
