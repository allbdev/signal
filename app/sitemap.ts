import type { MetadataRoute } from "next";
import { getTransmissions } from "@/lib/content";
import { buildSitemap } from "@/lib/sitemap";

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemap({ en: getTransmissions("en"), pt: getTransmissions("pt") });
}
