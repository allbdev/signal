# Signal: rules for this repo

These override the global defaults in `~/.claude/CLAUDE.md`. Also read `AGENTS.md` (Next.js 16 notes) and
`README.md` (content format and architecture).

## Git

- **Work on `main` and push to `main`.** No feature branches or PRs unless asked. This repo opts in to committing and
  pushing automatically once work is verified. `git push origin main` is pre-approved for every agent in
  `.claude/settings.json`; use exactly that command (never force-push).
- **Run the `security-audit` skill before every push.** Fix what it finds (or record why not) before pushing.
- **Small, logical commits.** One concern per commit (a feature, its tests, a fix, a refactor), each leaving the tree
  building. Never bundle unrelated changes.
- Conventional Commits: `<type>(<scope>): <summary>`. Scopes in use: `content`, `i18n`, `markdown`, `ui`, `home`,
  `post`, `notes`, `devlogs`, `posts`, `about`, `og`, `feeds`, `seo`, `social`, `security`.
- Stage paths explicitly; never `git add -A`.

## Quality bar

- **Every feature ships with logic tests** (Vitest, `*.test.ts` next to the code). Put logic in plain functions under
  `lib/` so it can be tested without rendering.
- Before pushing: `pnpm lint && pnpm typecheck && pnpm test && pnpm build` all green.

## Languages

- **Everything is bilingual: English (`en`) and Brazilian Portuguese (`pt`, `pt-BR`).**
- UI strings live in `lib/i18n/dictionaries/{en,pt}.ts`; the tests fail if keys, array lengths or placeholders differ.
- Every transmission and series must exist in both `content/en` and `content/pt` with the same number (enforced by
  `lib/content/seed.test.ts`).

## Next.js specifics

- The site is fully static: `cacheComponents` is off, dynamic routes use `generateStaticParams` with
  `dynamicParams = false`, and route handlers use `dynamic = "force-static"`.
- The root layout is `app/[lang]/layout.tsx`. `proxy.ts` (formerly middleware) redirects paths without a locale.
- Production URL: https://signal.vinicius-albuquerque.com.br (set in `lib/site.ts`).
