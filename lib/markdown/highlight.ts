import type { Element, Root as HastRoot } from "hast";
import { toString as hastToString } from "hast-util-to-string";
import { createHighlighter, type Highlighter } from "shiki";
import { visit } from "unist-util-visit";
import { parseCodeMeta } from "./plugins";
import { signalTheme } from "./theme";

export const supportedLanguages = [
  "ts", "tsx", "js", "jsx", "json", "yaml", "bash", "sh", "css", "html", "md", "go", "sql", "diff", "python",
] as const;

let highlighter: Promise<Highlighter> | undefined;

function getHighlighter() {
  highlighter ??= createHighlighter({ themes: [signalTheme], langs: [...supportedLanguages] });
  return highlighter;
}

function languageOf(code: Element): string | undefined {
  const classes = (code.properties.className as string[] | undefined) ?? [];
  return classes.find((c) => c.startsWith("language-"))?.slice("language-".length);
}

/**
 * Highlights fenced code with Shiki and wraps it in `<div data-codeblock>`
 * carrying the title, language and raw source (for the Copy button).
 */
export function rehypeCodeBlocks() {
  return async (tree: HastRoot) => {
    const hl = await getHighlighter();
    const loaded = new Set(hl.getLoadedLanguages());
    visit(tree, "element", (node: Element, index, parent) => {
      if (node.tagName !== "pre" || !parent || index === undefined) return;
      const code = node.children.find((c): c is Element => c.type === "element" && c.tagName === "code");
      if (!code) return;
      const lang = languageOf(code);
      const source = hastToString(code).replace(/\n$/, "");
      const meta = (code.data as { meta?: string } | undefined)?.meta;
      const { title } = parseCodeMeta(meta);
      const highlighted = hl.codeToHast(source, {
        lang: lang && loaded.has(lang) ? lang : "text",
        theme: "signal",
      });
      const pre = highlighted.children[0] as Element;
      pre.properties = { className: ["code-pre"], tabIndex: 0 };
      parent.children[index] = {
        type: "element",
        tagName: "div",
        properties: {
          dataCodeblock: "",
          dataTitle: title,
          dataLang: lang,
          dataCode: source,
          className: ["codeblock"],
        },
        children: [pre],
      };
    });
  };
}
