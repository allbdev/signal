---
number: 14
type: post
title: "Shipping a SaaS solo: what 540 merged PRs taught me"
date: 2026-11-24
excerpt: No reviewer, no QA, ~70 customers. The CI gates and deploy ritual that let me merge daily without breaking anyone's morning.
tldr:
  - With no reviewer, CI is the reviewer. Make it strict.
  - Small PRs and one-click rollback turn deploys into a non-event.
  - Add feature flags on day one, not in year two.
linkedin: |
  I'm the only engineer on a SaaS with ~70 paying customers. No reviewer, no QA, no on-call rotation.

  540 merged PRs later, three things keep it calm:

  1. With no reviewer, CI is the reviewer. Make it strict.
  2. Small PRs and one-click rollback turn deploys into a non-event.
  3. Add feature flags on day one, not in year two.

  The full setup, pipeline included, is on Signal.
cover: /images/path-trader-dashboard.webp
coverAlt: Path Trader analytics dashboard
tags: [engineering, saas]
---

I'm the only engineer on a SaaS with around 70 paying customers. No reviewer, no QA, no on-call rotation. Here's the setup that lets me merge daily anyway.

## The pipeline is the reviewer

Everything lives in one repository, so there's one pipeline and [one deploy](https://vercel.com/docs/deployments). It runs on every push to every branch, and scripts like `pnpm db:reset` make any state reproducible in seconds.

```yaml title=".github/workflows/ci.yml"
# Nothing merges red.
jobs:
  verify:
    steps:
      - run: pnpm lint && pnpm typecheck
      - run: pnpm test --coverage
      - run: pnpm e2e --project=smoke
```

> [!NOTE]
> Smoke E2E runs against the Vercel preview, not localhost. It catches env and edge-runtime bugs a local run never sees.

> The pipeline isn't there to slow me down. It's the colleague who never gets tired of saying no.

## Deploys you don't think about

About 56 production deploys so far. The ritual is boring on purpose: merge only when the preview is green, run backwards-compatible migrations first, watch errors for fifteen minutes, and roll back without debate.

- Every PR small enough to revert without thinking.
- AI writes many first drafts. CI decides what ships.

## The checklist

1. Preview is green, including smoke E2E.
2. Migrations are additive and already applied.
3. The feature is behind a flag if it touches billing.
4. Fifteen minutes of watching the error dashboard after the merge.

| Gate | Runs on | Blocks merge |
| --- | --- | --- |
| Lint and types | every push | yes |
| Unit tests | every push | yes |
| Smoke E2E | preview deploy | yes |
| Full E2E | nightly | no |

None of this is clever. That's the point: when you're alone, the system has to be boring enough that you trust it at 7am.
