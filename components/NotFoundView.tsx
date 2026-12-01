import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { SignalIcon } from "./icons";

export function NotFoundView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <main className="wrap flex flex-1 flex-col justify-center gap-8 py-24">
      <SignalIcon size={56} className="opacity-40" />
      <h1 className="m-0 font-display text-[clamp(3.5rem,9vw,8rem)] font-semibold leading-[0.88] tracking-[-0.05em]">
        {dict.notFound.title}
        <span className="text-mint">.</span>
      </h1>
      <p className="m-0 max-w-[520px] text-[1.1rem] leading-[1.7] text-muted">{dict.notFound.body}</p>
      <Link href={routes.home(locale)} className="btn-primary btn-lg self-start">
        {dict.notFound.back}
      </Link>
    </main>
  );
}
