import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Footer({ dict, markdownHref }: { dict: Dictionary; markdownHref?: string }) {
  return (
    <footer className="meta mt-auto flex flex-wrap justify-between gap-3 border-t border-hairline px-[clamp(20px,4vw,56px)] py-6">
      <span>
        {dict.footer.publication} ·{" "}
        {markdownHref ? (
          <a href={markdownHref} className="text-muted">
            {dict.post.viewAsMarkdown}
          </a>
        ) : (
          dict.footer.writtenInMarkdown
        )}
      </span>
      <a href={site.links.portfolio} className="text-muted">
        {dict.footer.portfolio}
      </a>
    </footer>
  );
}
