import type { Blockquote, List, Root as MdRoot, RootContent } from "mdast";
import type { Element, Root as HastRoot } from "hast";
import { toString } from "mdast-util-to-string";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";
import { rehypeCodeBlocks } from "./highlight";
import { calloutType, quoteText, rehypeFigures, rehypeSafeLinks, remarkSignalBlocks } from "./plugins";

/**
 * Raw HTML in Markdown is never rendered (remark-rehype drops it without
 * `allowDangerousHtml`), so content can't inject scripts or markup.
 */
function baseProcessor() {
  return unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkSignalBlocks)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeSafeLinks)
    .use(rehypeFigures)
    .use(rehypeCodeBlocks);
}

/** Markdown → hast, ready for React rendering with custom components. */
export async function renderMarkdownToHast(markdown: string): Promise<HastRoot> {
  const processor = baseProcessor();
  return (await processor.run(processor.parse(markdown))) as HastRoot;
}

/** Strips app-only attributes so feed readers get clean, standard HTML. */
function rehypeFeedHtml() {
  return (tree: HastRoot) => {
    visit(tree, "element", (node: Element) => {
      if ("dataCode" in node.properties) delete node.properties.dataCode;
      if ("dataQuote" in node.properties) {
        node.tagName = "blockquote";
        node.properties = {};
      }
    });
  };
}

/** Markdown → HTML string, used for RSS. */
export async function renderMarkdownToHtml(markdown: string): Promise<string> {
  const file = await baseProcessor().use(rehypeFeedHtml).use(rehypeStringify).process(markdown);
  return String(file);
}

function parse(markdown: string): MdRoot {
  return unified().use(remarkParse).use(remarkGfm).parse(markdown);
}

/** Plain-text quotes from every non-callout blockquote, in document order. */
export function extractPullQuotes(markdown: string): string[] {
  const quotes: string[] = [];
  visit(parse(markdown), "blockquote", (node: Blockquote) => {
    if (!calloutType(node)) quotes.push(quoteText(node));
    return "skip";
  });
  return quotes;
}

function blockToText(node: RootContent): string {
  switch (node.type) {
    case "code":
      return node.value;
    case "list":
      return (node as List).children
        .map((item, i) => `${node.ordered ? `${(node.start ?? 1) + i}.` : "-"} ${toString(item)}`)
        .join("\n");
    case "thematicBreak":
      return "";
    default:
      return toString(node);
  }
}

/** Markdown → plain text with paragraph breaks kept. Used for "Copy for LinkedIn". */
export function markdownToPlainText(markdown: string): string {
  return parse(markdown)
    .children.map(blockToText)
    .filter((text) => text.trim() !== "")
    .join("\n\n")
    .trim();
}

export { parseCodeMeta, calloutTypes, type CalloutType } from "./plugins";
