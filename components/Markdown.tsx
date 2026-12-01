import type { ComponentProps, ReactNode } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { toJsxRuntime, type Components } from "hast-util-to-jsx-runtime";
import type { Transmission } from "@/lib/content/types";
import { formatNumber, type Dictionary } from "@/lib/i18n";
import { renderMarkdownToHast } from "@/lib/markdown";
import { routes } from "@/lib/routes";
import { CopyButton } from "./CopyButton";
import { ImageIcon } from "./icons";
import { ShareImageButton } from "./ShareImageButton";

type DataProps = Record<string, unknown> & { children?: ReactNode; className?: string };

interface Props {
  source: string;
  dict: Dictionary;
  /** Needed for pull quote share cards. */
  transmission?: Pick<Transmission, "locale" | "slug" | "number">;
  className?: string;
}

export async function Markdown({ source, dict, transmission, className = "prose" }: Props) {
  const tree = await renderMarkdownToHast(source);

  const components: Partial<Components> = {
    div(props: DataProps) {
      if (props["data-codeblock"] === undefined) return <div {...(props as ComponentProps<"div">)} />;
      const title = props["data-title"] as string | undefined;
      const code = String(props["data-code"] ?? "");
      return (
        <div className="codeblock">
          <div className="flex items-center justify-between gap-3 border-b border-[rgba(151,166,180,0.12)] px-4 py-2.5">
            <span className="text-[0.75rem] text-[#8b9caa]">{title ?? (props["data-lang"] as string) ?? ""}</span>
            <CopyButton
              text={code}
              label={dict.common.copy}
              copiedLabel={dict.common.copied}
              failedLabel={dict.common.copyFailed}
              icon={false}
              className="cursor-pointer rounded-md border border-[rgba(151,166,180,0.16)] px-2 py-1 text-[0.72rem] text-[#8b9caa] hover:border-mint hover:text-mint"
            />
          </div>
          {props.children}
        </div>
      );
    },
    aside(props: DataProps) {
      const type = props["data-callout"] as "note" | "tip" | "warning" | undefined;
      if (!type) return <aside {...(props as ComponentProps<"aside">)} />;
      const label = { note: dict.post.noteLabel, tip: dict.post.tipLabel, warning: dict.post.warningLabel }[type];
      return (
        <aside className="flex flex-col gap-2 rounded-2xl border border-hairline bg-raised px-6 py-5 text-base leading-[1.65] [&_p]:m-0">
          <div className="flex items-center gap-2.5 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mint">
            <span aria-hidden="true" className="size-2 rounded-full bg-mint" />
            {label}
          </div>
          {props.children}
        </aside>
      );
    },
    figure(props: DataProps) {
      if (props["data-pullquote"] === undefined) return <figure {...(props as ComponentProps<"figure">)} />;
      const index = Number(props["data-pullquote"]);
      const text = String(props["data-quote"] ?? "");
      return (
        <figure className="pullquote flex flex-col gap-7 border-y border-hairline py-14">
          <blockquote className="m-0 font-display text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1.08] tracking-[-0.035em] text-ink">
            <span className="text-mint">“</span>
            {text}
            <span className="text-mint">”</span>
          </blockquote>
          {transmission && (
            <figcaption className="flex flex-wrap items-center justify-between gap-3">
              <span className="meta text-[0.75rem]">{formatNumber(transmission.number)} · signal</span>
              <ShareImageButton
                imageUrl={routes.quoteCard(transmission, index)}
                filename={`signal-${transmission.slug}-quote-${index + 1}.png`}
                shareTitle={text}
                className="btn-secondary px-3.5 py-2 text-[0.88rem]"
              >
                <ImageIcon size={15} />
                {dict.post.shareQuote}
              </ShareImageButton>
            </figcaption>
          )}
        </figure>
      );
    },
  };

  return <div className={className}>{toJsxRuntime(tree, { Fragment, jsx, jsxs, components })}</div>;
}
