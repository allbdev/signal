import { getSeriesById, getTransmissions } from "@/lib/content";
import { buildLlmsFullTxt } from "@/lib/feeds";
import { getDictionary, locales } from "@/lib/i18n";

export const dynamic = "force-static";

export function GET() {
  const body = buildLlmsFullTxt(
    locales.map((locale) => ({
      locale,
      dict: getDictionary(locale),
      items: getTransmissions(locale),
      seriesOf: (t) => (t.series ? getSeriesById(locale, t.series) : undefined),
    })),
  );
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
