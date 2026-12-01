import type { Blockquote, Paragraph, Root as MdRoot } from "mdast";
import type { Element, ElementContent, Root as HastRoot } from "hast";
import { toString } from "mdast-util-to-string";
import { visit, SKIP } from "unist-util-visit";

export const calloutTypes = ["note", "tip", "warning"] as const;
export type CalloutType = (typeof calloutTypes)[number];

const CALLOUT_MARKER = /^\[!(NOTE|TIP|WARNING)\][ \t]*\n?/i;

/** Returns the callout type for a `> [!NOTE]` style blockquote, or null for a plain quote. */
export function calloutType(node: Blockquote): CalloutType | null {
  const first = node.children[0];
  if (first?.type !== "paragraph") return null;
  const text = first.children[0];
  if (text?.type !== "text") return null;
  const match = CALLOUT_MARKER.exec(text.value);
  return match ? (match[1].toLowerCase() as CalloutType) : null;
}

/** Text of a plain blockquote, as shown on the pull quote and its share card. */
export function quoteText(node: Blockquote): string {
  return node.children.map((child) => toString(child)).join(" ").replace(/\s+/g, " ").trim();
}

/**
 * Turns `> [!NOTE]` blockquotes into `<aside data-callout>` and every other
 * blockquote into a pull quote `<figure data-pullquote>` with its index.
 */
export function remarkSignalBlocks() {
  return (tree: MdRoot) => {
    let quoteIndex = 0;
    visit(tree, "blockquote", (node: Blockquote) => {
      const type = calloutType(node);
      if (type) {
        const first = node.children[0] as Paragraph;
        const text = first.children[0];
        if (text.type === "text") text.value = text.value.replace(CALLOUT_MARKER, "");
        if (text.type === "text" && text.value === "") first.children.shift();
        if (first.children.length === 0) node.children.shift();
        node.data = { hName: "aside", hProperties: { dataCallout: type } };
      } else {
        node.data = {
          hName: "figure",
          hProperties: { dataPullquote: quoteIndex++, dataQuote: quoteText(node) },
        };
      }
      return SKIP;
    });
  };
}

const SAFE_HREF = /^(https?:|mailto:|\/|#|\.\/|\.\.\/)/i;

/** Drops unsafe link protocols (javascript:, data:, …) and opens external links in a new tab. */
export function rehypeSafeLinks() {
  return (tree: HastRoot) => {
    visit(tree, "element", (node: Element) => {
      if (node.tagName !== "a") return;
      const href = String(node.properties.href ?? "");
      if (!SAFE_HREF.test(href)) {
        delete node.properties.href;
        return;
      }
      if (/^https?:/i.test(href)) {
        node.properties.target = "_blank";
        node.properties.rel = ["noopener", "noreferrer"];
      }
    });
  };
}

/** A paragraph holding only an image becomes `<figure>` with the title as `<figcaption>`. */
export function rehypeFigures() {
  return (tree: HastRoot) => {
    visit(tree, "element", (node: Element, index, parent) => {
      if (node.tagName !== "p" || !parent || index === undefined) return;
      const meaningful = node.children.filter((c) => !(c.type === "text" && c.value.trim() === ""));
      if (meaningful.length !== 1) return;
      const img = meaningful[0];
      if (img.type !== "element" || img.tagName !== "img") return;
      const caption = img.properties.title ? String(img.properties.title) : undefined;
      delete img.properties.title;
      img.properties.loading = "lazy";
      img.properties.decoding = "async";
      const children: ElementContent[] = [img];
      if (caption) children.push({ type: "element", tagName: "figcaption", properties: {}, children: [{ type: "text", value: caption }] });
      parent.children[index] = { type: "element", tagName: "figure", properties: { className: ["md-figure"] }, children };
    });
  };
}

/** Reads `title="file.ts"` (or `title=file.ts`) from a fenced code block's meta string. */
export function parseCodeMeta(meta: string | undefined | null): { title?: string } {
  if (!meta) return {};
  const match = /title=(?:"([^"]*)"|'([^']*)'|(\S+))/.exec(meta);
  const title = match?.[1] ?? match?.[2] ?? match?.[3];
  return title ? { title } : {};
}
