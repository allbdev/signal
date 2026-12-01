import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/SectionTitle";
import { TransmissionGrid } from "@/components/TransmissionGrid";
import { getTransmissions } from "@/lib/content";
import { getDictionary, isLocale, plural } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { localeAlternates, pageMetadata } from "@/lib/seo";
import { collectionJsonLd } from "@/lib/structured-data";

export async function generateMetadata({ params }: PageProps<"/[lang]/posts">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMetadata({
    locale: lang,
    title: dict.posts.title,
    description: dict.posts.intro,
    path: routes.posts(lang),
    alternates: localeAlternates(routes.posts),
    image: routes.pageOgImage(lang, "posts"),
    markdown: routes.pageMarkdown(lang, "posts"),
  });
}

export default async function PostsPage({ params }: PageProps<"/[lang]/posts">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const posts = getTransmissions(lang, "post");
  return (
    <>
      <Header locale={lang} dict={dict} alternates={localeAlternates(routes.posts)} active="posts" />
      <main>
        <JsonLd
          data={collectionJsonLd(lang, {
            name: dict.posts.title,
            description: dict.posts.intro,
            path: routes.posts(lang),
            items: posts,
            dict,
          })}
        />
        <PageHero title={dict.posts.title} intro={dict.posts.intro} count={plural(posts.length, dict.posts.count)} />
        <section aria-label={dict.posts.title} className="wrap pb-24">
          {posts.length ? <TransmissionGrid items={posts} dict={dict} headingLevel={2} /> : <p className="text-muted">{dict.posts.empty}</p>}
        </section>
      </main>
      <Footer dict={dict} />
    </>
  );
}
