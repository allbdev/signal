# Signal — a standalone blog by Vinícius Albuquerque

Design handoff for **Signal**, a personal blog that runs as its own app, separate from the portfolio at [vinicius-albuquerque.com.br](https://www.vinicius-albuquerque.com.br). This folder holds the page designs as static HTML, the images they use, and this document, which explains what Signal is, how it should work and what each page does.

> The designs are reference files, not production code. Open any `.html` file in a browser to view it. All copy, dates, numbers and project statuses are placeholders unless marked otherwise.

---

## 1. What it is

Signal is a Markdown-driven blog. Every piece of content is one `.md` file in the repo. Next.js reads those files at build time and generates static pages, share images, an RSS feed and AI-readable Markdown copies. There is no CMS, no database and no runtime backend.

Every piece of content is a **transmission** with a sequential number (`#001`, `#002`, …). Transmissions come in three types:

| Type | What it is | Typical length |
|---|---|---|
| `post` | Deep dives: architecture, frontend craft, shipping AI-written code safely | 5–10 min |
| `note` | Short thoughts, opinions, TILs. A few lines, no title page | < 1 min |
| `devlog` | Build diaries for games and side projects, published in parts inside a series | 3–8 min |

## 2. Goal

1. **Grow a social presence.** Vinícius wants to be more active on social media, and every page is designed to be shared: branded share images, "Copy for LinkedIn" buttons, quotes you can save as images.
2. **Show the thinking behind the work.** The portfolio shows the finished projects; Signal shows the decisions, mistakes and lessons behind them.
3. **Support the career goal quietly.** Readers who arrive from LinkedIn can reach the portfolio in one click, and the About page carries the "available for remote roles" signal.
4. **Stay cheap to run and easy to write.** Writing a post means adding a Markdown file and pushing. Everything else is generated.

## 3. Identity: same family, different app

Signal borrows the portfolio's design system so it reads as the same person, but changes the layout and personality so it feels like its own product.

**Kept from the portfolio**

- **Colors:** Console Night background `#0a0e13`, panels `#10151c` / `#131a22`, hairlines `rgba(151,166,180,0.14)`, text `#e9eef3`, muted `#8fa0ae`.
- **One accent:** Signal Mint `#34d399`. Text on mint is always Mint Ink `#071a10`.
- **Three type voices:** Space Grotesk (display), Instrument Sans (reading), JetBrains Mono (labels, numbers, code).
- **Interactions:** flat at rest; on hover, cards lift 6px with a mint-tinted glow. Everything uses one easing curve, `cubic-bezier(0.22, 1, 0.36, 1)`, and respects `prefers-reduced-motion`.
- **Signature pieces:** the terminal-style code block, mono status chips, the pulsing availability dot (used only on About).

**What makes it different**

- **Its own brand:** a lowercase `signal` wordmark with a three-bar signal icon, plus the byline "by Vinícius Albuquerque".
- **No sidebar:** a horizontal top bar (All · Posts · Notes · Devlogs · About), a language switch and a **Follow** button.
- **Giant numbers:** each transmission's number is set huge in light Space Grotesk mint. It is the main visual on every page.
- **Poster-like layout:** oversized headlines (up to 8rem), a full-width cover image, a scrolling topic band.
- **Notes look different:** note cards get a dark mint tint (`#0d1a15`) and a mint border, so short content stands apart from long posts.

## 4. How it works

### Content structure

```
content/
├── en/
│   ├── 014-shipping-a-saas-solo.md      # post
│   ├── 013-commit-skyline.md            # post
│   ├── 012-ci-hot-take.md               # note
│   └── 011-dig-to-japan-part-2.md       # devlog
└── pt/
    └── …same numbers, translated
```

The filename is `[number]-[slug].md`. The same number in `en/` and `pt/` links the two translations.

### Frontmatter

```yaml
---
number: 14                 # transmission #014
type: post                 # post | note | devlog
title: Shipping a SaaS solo: what 540 merged PRs taught me
date: 2026-11-24
excerpt: One line for cards and share previews
tldr:                      # "Key takeaways" box at the top of a post
  - With no reviewer, CI is the reviewer
  - Small PRs and one-click rollback
linkedin: |                # text copied by "Copy as LinkedIn post"
  Short version of the post…
cover: ./cover.webp        # optional
tags: [engineering, saas]
series: dig-to-japan       # devlogs only
part: 2                    # devlogs only
---
```

- `note`: only `number`, `type`, `date` and the body are needed. The body becomes the card text.
- Reading time is computed at build (~220 words per minute).
- Drafts can be excluded with `draft: true`.

### Build outputs

| Output | Route / file | Notes |
|---|---|---|
| Home | `/[lang]` | Latest transmission as hero, then a mixed grid |
| Post / devlog page | `/[lang]/[number]-[slug]` | Full article |
| Note permalink | `/[lang]/[number]-[slug]` | A single note, larger |
| Notes feed | `/[lang]/notes` | |
| Devlogs | `/[lang]/devlogs` | Grouped by `series` |
| About | `/[lang]/about` | |
| Share image | `opengraph-image.tsx` per route | 1200×630, see `social/og-card.html` |
| Note image | `/[lang]/[slug]/card.png` | 1080×1080, see `social/note-card.html` |
| Markdown copy | `/md/[lang]/[slug]` | Raw Markdown for AI assistants |
| `llms.txt` | `/llms.txt` | Index of everything for AI assistants |
| RSS | `/[lang]/rss.xml` | |
| Sitemap | `/sitemap.xml` | |

### Suggested stack

Next.js (App Router, `output: 'export'` or static rendering on Vercel), TypeScript, `gray-matter` for frontmatter, `remark` / `rehype` (or MDX) for Markdown, `shiki` for code highlighting using only mint and grey, `next/og` for the share images. The portfolio already uses MUI + Emotion, but Signal can use Tailwind alone, since its pages are simpler.

### Markdown → component map

| Markdown | Renders as |
|---|---|
| `## Heading` / `### Heading` | Space Grotesk 600, 1.9rem / 1.25rem |
| Paragraph | Instrument Sans 1.0625rem, line-height 1.75, max width 680px |
| `` `inline code` `` | Mono pill on Raised Panel with a hairline border |
| ```` ```lang title="file" ```` | Terminal well: dark background, mint 22% border, filename and Copy button |
| `> quote` | Poster pull quote, wider than the text column, with "Share quote as image" |
| `> [!NOTE]` | Raised panel with a mint dot and "NOTE" label |
| `- item` / `1. item` | Mint dot bullets / mono mint numerals `01` `02` |
| Tables | Hairline rows, mono uppercase header |
| `![alt](src "caption")` | 20px radius image, mono caption |
| Links | Underlined at 50% mint |

## 5. Pages

### Home (`pages/home.html`)

The front page.

- **Top bar:** wordmark, menu, EN/PT switch, Follow button.
- **Hero:** the latest transmission. A giant `#014` sits next to the type chip, date, reading time, a large title and an excerpt, with a full-width cover image below.
- **Topic band:** a slow scrolling strip of topics separated by mint slashes (paused under reduced motion).
- **Transmissions grid:** a mixed grid of cards. Post cards show number, type chip, title, excerpt and meta. Note cards show the full note text with a **Copy for LinkedIn** button. Devlog cards have a cover image. "Load older transmissions" at the end.
- **"Tune in." section:** a big closing headline with Follow on LinkedIn, RSS and GitHub.
- **Footer:** "a publication by Vinícius Albuquerque" and a link to the portfolio.

### Post (`pages/post.html`)

The reading experience, and the reference for how every Markdown element looks.

- **Top bar** with a reading progress line in the middle.
- **Header:** giant number, type chip, meta, a very large title and the cover image.
- **Key takeaways box:** filled from `tldr`. Its **Copy as LinkedIn post** button copies the `linkedin` field, so sharing a post takes one click.
- **Body:** a centered 680px column with every Markdown element shown: headings, inline code, link, code block, note, lists.
- **Poster pull quote:** breaks out to 1040px wide, with **Share quote as image**.
- **"Pass the signal on" panel:** shows a preview of the share card people will see in their feed, plus Share on LinkedIn, Copy link and Download card.
- **Navigation:** the previous transmission, and a "#015 is on its way" card that pushes Follow.
- **Footer** with a "view as Markdown" link.

### Notes (`pages/notes.html`)

A feed of short content.

- **Header:** "Notes." in 8rem type with a short intro and a count.
- **Feed:** one centered column. Each note has its mint number and date on the left, and on the right the note in large Space Grotesk plus actions: **Copy for LinkedIn**, **Save as image** (the 1080×1080 card) and **Permalink**.
- **Variants shown:** a plain note; a note with a code snippet and a `til` tag; a note with a linked card to a related devlog.

### Devlogs (`pages/devlogs.html`)

Build diaries grouped by project.

- **Header:** "Devlogs." with intro and counts.
- **Series card:** project screenshot, name, status chip, part count, description and a "Start from part 1" button. Statuses follow the portfolio's rules: "In development" is neutral (hollow dot), "Shipped" is mint (solid dot).
- **Parts timeline:** the parts sit on a horizontal mint line with a dot per published part. The next, unpublished part is an outlined card with a dashed border.
- **Series shown:** Dig to Japan with a Spoon (with timeline), Shave the Capybara (card only) and "Building Signal, in public" (a compact series with no image).

### About (`pages/about.html`)

Who writes Signal and why.

- **Headline:** "I'm Vinícius. I build products solo and write down what works." The last words are in mint.
- **Meta line:** role, location and the pulsing **Available for remote roles** dot, which links to the portfolio.
- **Why Signal exists:** three short paragraphs, next to a list of facts (Now, Before, Stack, Experience, Languages) taken from the portfolio's `PRODUCT.md`.
- **What you'll find here:** three cards, one per content type, each linking to its page.
- **How it's made:** a short explanation next to a terminal showing the `content/` folder.
- **"Say hi.":** LinkedIn, Email, GitHub, Portfolio and RSS.

### Social images (`social/`)

Templates for images generated at build time with `next/og`.

- **`og-card.html`, 1200×630:** the share preview for every post on LinkedIn, X, Slack and so on. Shows the wordmark, `#014 · POST`, the title, author and reading time, with a huge dark-mint number in the background.
- **`note-card.html`, 1080×1080:** a square image of a note for posting on LinkedIn. Shows the number, a NOTE chip, the note text, wordmark and name.

## 6. Social features summary

| Feature | Where | Source |
|---|---|---|
| Copy for LinkedIn | Note cards, Notes feed | The note body |
| Copy as LinkedIn post | Post, Key takeaways box | `linkedin` frontmatter |
| Save as image | Notes feed | 1080×1080 note card |
| Share quote as image | Post pull quote | The quote text, same card style |
| Share card preview | End of every post | 1200×630 OG image |
| Follow button | Top bar on every page | Links to LinkedIn |

## 7. Accessibility and behavior rules

- Text contrast meets 4.5:1. Muted text uses the muted color, never opacity.
- Every control is a real `<a>` or `<button>`. Focus shows a 2px mint outline with a 3px offset.
- Icon-only links carry `aria-label`. Decorative numbers and icons are `aria-hidden`.
- All motion (topic band, card lift, availability dot) is disabled under `prefers-reduced-motion`.
- Pages are fluid: grids reflow and the top bar wraps at phone width.

## 8. Files in this folder

```
signal-design/
├── README.md               # this file
├── pages/
│   ├── home.html
│   ├── post.html
│   ├── notes.html
│   ├── devlogs.html
│   └── about.html
├── social/
│   ├── og-card.html        # 1200×630
│   └── note-card.html      # 1080×1080
└── assets/                 # screenshots from the portfolio, used as placeholders
    ├── path-trader-dashboard.webp
    ├── dig-title.webp
    ├── dig-fossils.webp
    └── capybara-title.webp
```

Fonts load from Google Fonts, so the pages need an internet connection to show the right typefaces.

## 9. Open items

- **Placeholder content:** post titles, note text, dates, transmission numbers, series part counts and the project statuses ("Shipped" for Shave the Capybara, "In development" for Dig to Japan) are examples. The facts on About come from the portfolio's `PRODUCT.md`.
- **Posts page:** "Posts" in the menu currently points to Home. A dedicated posts list with tag filters can be added.
- **Not yet designed:** phone-specific layouts (the pages are fluid but have not been reviewed at phone size), a light mode, the search experience, a 404 page and the Portuguese versions.
- **Domain:** to be decided, for example `signal.vinicius-albuquerque.com.br`.
- **Follow:** currently means LinkedIn. A newsletter could be added later if wanted.
