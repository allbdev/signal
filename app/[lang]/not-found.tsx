import { lang } from "next/root-params";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NotFoundView } from "@/components/NotFoundView";
import { defaultLocale, getDictionary, isLocale } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { localeAlternates } from "@/lib/seo";

export default async function NotFound() {
  const value = await lang();
  const locale = isLocale(value) ? value : defaultLocale;
  const dict = getDictionary(locale);
  return (
    <>
      <Header locale={locale} dict={dict} alternates={localeAlternates(routes.home)} />
      <NotFoundView locale={locale} dict={dict} />
      <Footer dict={dict} />
    </>
  );
}
