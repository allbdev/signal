import matter from "gray-matter";
import type { Locale } from "@/lib/i18n/config";
import { frontmatterSchema, seriesSchema } from "./schema";
import type { Series, Transmission } from "./types";

export const WORDS_PER_MINUTE = 220;

const FILENAME = /^(\d{3,})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/;

export function parseFilename(filename: string): { number: number; slug: string } {
  const match = FILENAME.exec(filename);
  if (!match) {
    throw new Error(`"${filename}" must be named [number]-[slug].md, e.g. 014-my-post.md`);
  }
  return { number: Number(match[1]), slug: filename.slice(0, -3) };
}

/** Counts words in Markdown, ignoring syntax characters, URLs and HTML comments. */
export function countWords(markdown: string): number {
  const text = markdown
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~|[\]()-]/g, " ");
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

export function readingMinutes(markdown: string): number {
  return Math.max(1, Math.round(countWords(markdown) / WORDS_PER_MINUTE));
}

function formatIssues(file: string, error: { issues: { path: PropertyKey[]; message: string }[] }) {
  const details = error.issues.map((i) => `  - ${i.path.join(".") || "(root)"}: ${i.message}`);
  return `Invalid frontmatter in ${file}:\n${details.join("\n")}`;
}

export function parseTransmission(raw: string, filename: string, locale: Locale): Transmission {
  const { number, slug } = parseFilename(filename);
  const { data, content } = matter(raw);
  const result = frontmatterSchema.safeParse(data);
  const file = `content/${locale}/${filename}`;
  if (!result.success) throw new Error(formatIssues(file, result.error));
  const fm = result.data;
  if (fm.number !== number) {
    throw new Error(`${file}: frontmatter number ${fm.number} does not match filename number ${number}`);
  }
  const body = content.trim();
  if (!body) throw new Error(`${file}: body is empty`);
  return {
    locale,
    slug,
    ...fm,
    body,
    readingMinutes: readingMinutes(body),
  };
}

export function parseSeries(raw: string, filename: string, locale: Locale): Series {
  const id = filename.replace(/\.md$/, "");
  const { data, content } = matter(raw);
  const result = seriesSchema.safeParse(data);
  if (!result.success) throw new Error(formatIssues(`content/${locale}/series/${filename}`, result.error));
  return { locale, id, ...result.data, description: content.trim() };
}
