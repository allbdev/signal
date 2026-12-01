import { localeTags, type Locale } from "./config";

/** Parses a `YYYY-MM-DD` string as a UTC date so formatting never shifts a day. */
export function parseIsoDate(value: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) throw new Error(`Invalid date "${value}", expected YYYY-MM-DD`);
  const [, y, m, d] = match;
  const date = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
  if (date.getUTCMonth() !== Number(m) - 1 || date.getUTCDate() !== Number(d)) {
    throw new Error(`Invalid calendar date "${value}"`);
  }
  return date;
}

export type DateStyle = "long" | "short";

/** "Nov 24, 2026" / "24 de nov. de 2026" (long) or "Nov 24" / "24 de nov." (short). */
export function formatDate(iso: string, locale: Locale, style: DateStyle = "long"): string {
  const options: Intl.DateTimeFormatOptions =
    style === "long"
      ? { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }
      : { month: "short", day: "numeric", timeZone: "UTC" };
  return new Intl.DateTimeFormat(localeTags[locale], options).format(parseIsoDate(iso));
}

/** "Dec 2026" / "dez. de 2026". */
export function formatMonth(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(localeTags[locale], {
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(parseIsoDate(iso));
}

/** Transmission numbers are always shown with three digits: 14 → "014". */
export function padNumber(n: number): string {
  return String(n).padStart(3, "0");
}

/** "#014" */
export function formatNumber(n: number): string {
  return `#${padNumber(n)}`;
}

/** Replaces `{name}` placeholders in a dictionary string. */
export function interpolate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) =>
    key in values ? String(values[key]) : whole,
  );
}

/** Picks the singular or plural form of a dictionary entry. */
export function plural(count: number, forms: { one: string; other: string }): string {
  return interpolate(count === 1 ? forms.one : forms.other, { count });
}
