import { serializeJsonLd } from "@/lib/structured-data";

/** Structured data for search engines. The JSON is escaped by serializeJsonLd, so it can't break out of the tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
