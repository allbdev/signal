import { z } from "zod";
import { seriesStatuses, transmissionTypes } from "./types";

/** YAML turns unquoted dates into Date objects; normalise them back to YYYY-MM-DD. */
const isoDate = z.preprocess(
  (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date must be YYYY-MM-DD"),
);

/** Images are served from /public or an https URL. Relative paths are rejected. */
const imagePath = z
  .string()
  .refine((v) => v.startsWith("/") || v.startsWith("https://"), {
    message: "image must be an absolute path (/images/x.webp) or an https URL",
  });

const tagList = z.preprocess(
  (value) => (typeof value === "string" ? value.split(",").map((t) => t.trim()) : value),
  z.array(z.string().min(1)),
);

export const frontmatterSchema = z
  .object({
    number: z.number().int().positive(),
    type: z.enum(transmissionTypes),
    title: z.string().min(1).optional(),
    date: isoDate,
    excerpt: z.string().min(1).optional(),
    tldr: z.array(z.string().min(1)).default([]),
    linkedin: z.string().min(1).optional(),
    cover: imagePath.optional(),
    coverAlt: z.string().optional(),
    tags: tagList.default([]),
    series: z.string().regex(/^[a-z0-9-]+$/).optional(),
    part: z.number().int().positive().optional(),
    related: z.number().int().positive().optional(),
    draft: z.boolean().default(false),
  })
  .strict()
  .superRefine((data, ctx) => {
    if (data.type !== "note" && !data.title) {
      ctx.addIssue({ code: "custom", path: ["title"], message: `${data.type} needs a title` });
    }
    if (data.type === "devlog" && (!data.series || !data.part)) {
      ctx.addIssue({ code: "custom", path: ["series"], message: "devlog needs series and part" });
    }
    if (data.type !== "devlog" && (data.series || data.part)) {
      ctx.addIssue({ code: "custom", path: ["series"], message: "only devlogs belong to a series" });
    }
    if (data.cover && !data.coverAlt) {
      ctx.addIssue({ code: "custom", path: ["coverAlt"], message: "cover needs coverAlt text" });
    }
  });

export type Frontmatter = z.infer<typeof frontmatterSchema>;

export const seriesSchema = z
  .object({
    title: z.string().min(1),
    status: z.enum(seriesStatuses),
    cover: imagePath.optional(),
    coverAlt: z.string().optional(),
    nextPart: z.string().min(1).optional(),
    order: z.number().int().default(0),
  })
  .strict()
  .superRefine((data, ctx) => {
    if (data.cover && !data.coverAlt) {
      ctx.addIssue({ code: "custom", path: ["coverAlt"], message: "cover needs coverAlt text" });
    }
  });
