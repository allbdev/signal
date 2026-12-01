import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, localeTags, locales } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { site } from "@/lib/site";
import "../globals.css";

const display = Space_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-space-grotesk", weight: ["300", "400", "500", "600", "700"] });
const sans = Instrument_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-instrument-sans", weight: ["400", "500", "600"] });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-jetbrains-mono", weight: ["400", "500"] });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.homeTitle, template: "%s · signal" },
    description: dict.meta.siteDescription,
    authors: [{ name: site.author, url: site.links.portfolio }],
    creator: site.author,
    alternates: {
      types: { "application/rss+xml": [{ url: routes.rss(lang), title: dict.feed.title }] },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0a0e13",
  colorScheme: "dark",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={localeTags[lang]} className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
