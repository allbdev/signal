import { NextResponse, type NextRequest } from "next/server";
import { localeRedirect } from "@/lib/i18n/redirect";

/** Redirects paths without a locale (like `/`) to the visitor's language. */
export function proxy(request: NextRequest) {
  const target = localeRedirect(request.nextUrl.pathname, request.headers.get("accept-language"));
  if (!target) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = target;
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = {
  matcher: ["/((?!_next/|images/|md/|llms\\.txt|llms-full\\.txt|(?:en|pt)\\.md$|sitemap\\.xml|robots\\.txt|icon\\.svg|en(?:/|$)|pt(?:/|$)).*)"],
};
