export const locales = ["en", "pt"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** BCP 47 tags used for `<html lang>`, hreflang and Intl formatting. */
export const localeTags: Record<Locale, string> = {
  en: "en",
  pt: "pt-BR",
};

/** OpenGraph locale identifiers. */
export const ogLocales: Record<Locale, string> = {
  en: "en_US",
  pt: "pt_BR",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "pt" : "en";
}
