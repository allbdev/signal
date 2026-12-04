# Signal

A Markdown-driven blog by Vinícius Albuquerque, live at
[signal.vinicius-albuquerque.com.br](https://signal.vinicius-albuquerque.com.br).

Every piece of content is a numbered **transmission** (`#001`, `#002`, …) in one of three formats: `post` (deep
dives), `note` (short thoughts) and `devlog` (build diaries in a series). Everything is in English and Brazilian
Portuguese. There is no CMS, database or runtime backend: Next.js prerenders every page, share image, feed and
Markdown copy at build time.

The design handoff that this app implements lives in [`design/`](design/README.md).

## Stack

Next.js 16 (App Router, fully static), TypeScript, Tailwind CSS 4, `gray-matter` + `zod` for frontmatter,
`remark`/`rehype` + Shiki for Markdown, `next/og` for share images and Vitest for tests.

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:3000 (scheduled transmissions are visible in dev)
pnpm test         # logic tests
pnpm lint
pnpm typecheck
pnpm build        # production build; fails on invalid content
```

## Writing

Add one Markdown file per language, with the same number in both:

```
content/
├── en/014-shipping-a-saas-solo.md
├── pt/014-lancando-um-saas-sozinho.md
└── {en,pt}/series/dig-to-japan.md     # devlog series metadata
```

The filename is `[number]-[slug].md` and becomes the URL (`/en/014-shipping-a-saas-solo`). Slugs may differ between
languages; the number links the translations.

```yaml
---
number: 14                 # must match the filename
type: post                 # post | note | devlog
title: "Shipping a SaaS solo"  # required for posts and devlogs; quote titles with a colon
date: 2026-11-24
excerpt: One line for cards and share previews
tldr:                      # "Key takeaways" box
  - With no reviewer, CI is the reviewer
linkedin: |                # copied by "Copy as LinkedIn post"
  Short version of the post…
cover: /images/cover.webp  # optional, from /public; needs coverAlt
coverAlt: Describe the image
tags: [engineering, saas]
series: dig-to-japan       # devlogs only
part: 2                    # devlogs only
related: 6                 # optional, links another transmission
---
```

`date` is also the publish date: a transmission dated in the future is scheduled. Builds include only transmissions
dated today or earlier in `America/Sao_Paulo` (`site.timeZone`), and `.github/workflows/publish.yml` rebuilds
production every day just after midnight there, so a scheduled one goes live on its date without another push. Both
translations must share the date.

Frontmatter is validated at build time. Unknown fields, a number that doesn't match the filename, a missing title or
translation, an unknown series or a dangling `related` all fail the build with a message that names the file.

### Markdown

| Markdown | Renders as |
| --- | --- |
| `## Heading` | Section heading with an anchor id |
| `` `code` `` | Mono pill |
| ```` ```ts title="file.ts" ```` | Terminal block with filename and Copy button (mint and grey highlighting) |
| `> quote` | Poster pull quote with "Share quote as image" |
| `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]` | Callout panel |
| `- item` / `1. item` | Mint dots / mono numerals |
| `![alt](/images/x.webp "caption")` | Rounded image with caption |

Raw HTML in Markdown is not rendered.

### Series

`content/{en,pt}/series/[id].md`:

```yaml
---
title: Dig to Japan with a Spoon
status: in-development     # in-development | shipped | paused
cover: /images/dig-title.webp
coverAlt: Title screen
nextPart: Coming when the spoon reaches Japan   # teaser for the next part
order: 1
---
One-paragraph description.
```

## What gets generated

| Output | Route |
| --- | --- |
| Home (latest as hero, paged grid) | `/[lang]`, `/[lang]/page/[n]` |
| Transmission | `/[lang]/[number]-[slug]` |
| Posts, Notes, Devlogs, About | `/[lang]/posts`, `/[lang]/notes`, `/[lang]/devlogs`, `/[lang]/about` |
| Share image 1200×630 | `/[lang]/[slug]/og.png`, `/[lang]/og/[page].png` |
| Note card 1080×1080 | `/[lang]/[slug]/card.png` |
| Quote card 1080×1080 | `/[lang]/[slug]/quote/[n]/card.png` |
| Markdown copy | `/md/[lang]/[slug]` |
| AI index | `/llms.txt` |
| RSS | `/[lang]/rss.xml` |
| Sitemap, robots | `/sitemap.xml`, `/robots.txt` |

`/` and other paths without a language redirect to the visitor's language (Accept-Language), defaulting to English.

## Project layout

```
app/            routes (everything under [lang] shares the localized root layout)
components/     UI components
content/        Markdown transmissions and series, per language
lib/content     loading, validation, sorting, series, pagination
lib/i18n        locales, EN/PT-BR dictionaries, negotiation, formatting
lib/markdown    remark/rehype pipeline, Shiki theme, plain-text and quote extraction
lib/og          share image models and renderers
lib/*.ts        routes, SEO metadata, feeds, sitemap, social helpers, security headers
design/         design handoff (reference only)
```

## Deploy

Built for Vercel. Point `signal.vinicius-albuquerque.com.br` at the project and it deploys on every push to `main`.
Site-wide settings (URL, social links, page sizes) live in [`lib/site.ts`](lib/site.ts).
