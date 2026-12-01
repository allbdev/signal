import { getTransmissions } from "@/lib/content";
import { buildLlmsTxt } from "@/lib/feeds";
import { getDictionary, locales } from "@/lib/i18n";

export const dynamic = "force-static";

export function GET() {
  const body = buildLlmsTxt(
    locales.map((locale) => ({ locale, dict: getDictionary(locale), items: getTransmissions(locale) })),
  );
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
