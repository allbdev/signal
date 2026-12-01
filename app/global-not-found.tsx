import type { Metadata } from "next";
import Link from "next/link";
import { SignalIcon } from "@/components/icons";
import { getDictionary } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · signal",
  robots: { index: false },
};

/** Shown for URLs that match no route. The locale is unknown here, so it speaks both languages. */
export default function GlobalNotFound() {
  const en = getDictionary("en");
  const pt = getDictionary("pt");
  return (
    <html lang="en" className={fontVariables}>
      <body className="flex min-h-screen flex-col">
        <main className="wrap flex flex-1 flex-col justify-center gap-8 py-24">
          <SignalIcon size={56} className="opacity-40" />
          <h1 className="m-0 font-display text-[clamp(3.5rem,9vw,8rem)] font-semibold leading-[0.88] tracking-[-0.05em]">
            {en.notFound.title}
            <span className="text-mint">.</span>
          </h1>
          <p className="m-0 max-w-[560px] text-[1.1rem] leading-[1.7] text-muted">
            {en.notFound.body}
            <br />
            <span lang="pt-BR">{pt.notFound.body}</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={routes.home("en")} className="btn-primary btn-lg">
              {en.notFound.back}
            </Link>
            <Link href={routes.home("pt")} lang="pt-BR" className="btn-secondary">
              {pt.notFound.back}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
