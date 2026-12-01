---
number: 14
type: post
title: "Shipping a SaaS solo: what 540 merged PRs taught me"
date: 2026-11-24
excerpt: No reviewer, no QA, ~70 customers. The CI gates, Playwright suites and performance budgets that let me merge daily without breaking anyone's morning.
tldr:
  - With no reviewer, CI is the reviewer. Make it strict.
  - Run end-to-end tests against a real deployment, not localhost.
  - Budgets turn performance and SEO from opinions into failing checks.
linkedin: |
  I'm the only engineer on a SaaS with ~70 paying customers. No reviewer, no QA, no on-call rotation.

  540 merged PRs later, three things keep it calm:

  1. With no reviewer, CI is the reviewer. Make it strict.
  2. Run end-to-end tests against a real deployment, not localhost.
  3. Budgets turn performance and SEO from opinions into failing checks.

  The full setup, pipeline included, is on Signal.
cover: /images/path-trader-dashboard.webp
coverAlt: Path Trader analytics dashboard
tags: [engineering, saas]
---

I'm the only engineer on a SaaS with around 70 paying customers. No reviewer, no QA, no on-call rotation. Here's the setup that lets me merge daily anyway.

## The pipeline is the reviewer

Everything lives in one Turborepo: the API, the app, the marketing site and the admin. Every pull request to `main` runs lint, type-check and unit tests, and only `release/vX.Y.Z` or `hotfix/vX.Y.Z` branches are allowed to merge there.

```yaml title=".github/workflows/site-e2e.yml"
# Nothing merges red.
on:
  pull_request:
    branches: [main]
jobs:
  site-e2e:
    steps:
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec playwright test
        env:
          PLAYWRIGHT_BASE_URL: ${{ vars.DEV_SITE_URL }}
```

> The pipeline isn't there to slow me down. It's the colleague who never gets tired of saying no.

## Playwright against a real deployment

The app has 16 Playwright specs covering the journeys that pay the bills: signing in, importing trades, the dashboard, billing when a card fails, the AI assistant. The marketing site and the admin have their own smoke suites.

None of them run against localhost in CI. Every merge to `develop` deploys the dev environment, and the release PR waits for that deploy to finish, cleans up stale test users through a token-protected endpoint, then runs the suites against the real thing.

> [!NOTE]
> A deployed environment catches what localhost never sees: environment variables, CORS, cookies and the real API, all at once.

The tests share one API and one database, so they run in order on a single worker, with two retries in CI and a trace and video kept for every failure. Slower, but a red run always means something.

## SEO is code, not a plugin

The marketing site is where customers come from, so search gets the same care as the product:

- A sitemap generated from the feature, integration, docs and blog content, with a fixed last-modified date for static pages so every deploy doesn't look like a rewrite to crawlers.
- Structured data for the organization, breadcrumbs, FAQ and blog posts, with its own unit tests.
- Blog posts rendered on the server, so crawlers get the text instead of an empty client-side viewer.

## Lighthouse and budgets

Performance has numbers, not vibes. The app has a budget of 150 kB of gzipped JavaScript for `/login` and 300 kB before the dashboard is usable, and a CI job fails when the entry chunk or the dashboard's import graph grows past it.

Lighthouse on `/login` and `/dashboard` is part of the release checklist. The last pass, on a throttled phone profile, cut the JavaScript needed before the first number appears on the dashboard from 490 to 296 kB, brought that first number from 6.8 to 5.4 seconds, and kept layout shift at zero.

## Deploys you don't think about

62 production releases so far. A release workflow cuts `release/vX.Y.Z` from `develop`, opens the PR to `main` and turns on auto-merge, so it ships the moment every check is green. The rest is boring on purpose: backwards-compatible migrations first, fifteen minutes of watching Sentry, and rollback without debate.

- Every PR small enough to revert without thinking.
- AI writes many first drafts. CI decides what ships.

## The checklist

1. The release PR is green, including Playwright against dev.
2. Migrations are additive and already applied.
3. The bundle budget holds, and Lighthouse is checked on the pages that changed.
4. Fifteen minutes of watching Sentry after the merge.

| Gate | When it runs |
| --- | --- |
| Lint and types | every PR to `main` |
| Unit tests and bundle budget | every PR to `main` |
| Playwright: app, site and admin | release PR, against the dev deployment |
| Lighthouse | release checklist |

None of this is clever. That's the point: when you're alone, the system has to be boring enough that you trust it at 7am.
