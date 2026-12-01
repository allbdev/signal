import { localeFromPathname, negotiateLocale } from "./negotiate";

/** Paths served without a locale prefix (feeds for machines, metadata files, assets). */
const UNPREFIXED = /^\/(md\/|llms\.txt$|llms-full\.txt$|sitemap\.xml$|robots\.txt$|icon\.svg$|images\/|_next\/|favicon\.ico$)/;

/**
 * Where a request without a locale should go, e.g. `/notes` → `/pt/notes` for a
 * Portuguese browser. Returns null when the path already has a locale or is
 * served as is.
 */
export function localeRedirect(pathname: string, acceptLanguage: string | null): string | null {
  if (localeFromPathname(pathname) || UNPREFIXED.test(pathname)) return null;
  if (/\.[a-z0-9]+$/i.test(pathname)) return null; // other static files
  const locale = negotiateLocale(acceptLanguage);
  return pathname === "/" ? `/${locale}` : `/${locale}${pathname.replace(/\/+$/, "")}`;
}
