---
number: 17
type: post
title: "Yearlog: a year in review for your git history"
date: 2026-12-02
excerpt: Everyone's posting their music stats for the year. This is that, but for commits, and it never leaves your machine.
tldr:
  - Yearlog reads every repo on your machine, private and client work included, and turns the year into a shareable report.
  - It runs locally. No account, no token, no network calls. Only the card you choose to post leaves your computer.
  - Free, MIT, plain Node with one dependency. PRs with new achievements are welcome.
linkedin: |
  Everyone's about to post their music year in review. I built the same thing for git history: Yearlog.

  It reads every repository on your machine, private and client work included, and turns the year into a report with a heatmap, streaks, top languages and a few achievements. It runs locally: no account, no token, no network calls.

  It's open source. The write-up is on Signal.
tags: [engineering]
related: 13
---

Every December the same thing happens: everyone posts the card with their year in music. I wanted that card for my commits. So I built it, and it's called Yearlog.

> Everyone's posting their music stats for the year. This is that, but for nerds.

## Why not just look at GitHub

The contribution graph on a GitHub profile only knows what was pushed to GitHub. Client work, the repos on GitLab or Bitbucket, the self-hosted stuff and the private side projects mostly don't show up. Yearlog doesn't ask GitHub anything. It looks for `.git` folders on your disk and reads the history straight from them.

## It never leaves your machine

No accounts, no tokens, no network calls. It's a Node script that runs `git log`, does the math and writes a single HTML file into an `out/` folder that is git-ignored, so your report never ends up in a commit either.

The only thing that ever leaves your computer is the card you decide to post. And the cards only show totals: no repo names, no code.

## What's in the report

- Total commits, active days, longest streak, lines added and deleted, busiest day and month
- A heatmap of the whole year
- When you code, by hour and by weekday
- Top languages and top repos (repo names can be hidden)
- Achievements: Night Owl, On Fire, Polyglot, Necromancer, Friday Deployer and a few more

## How it counts

A commit count is easy to inflate, so these are the rules:

- **Merge commits count**, like on GitHub. Merging a PR is work too. They add no lines, though.
- **Commits are deduplicated by hash**, so a repo cloned twice counts once.
- **Times use the author's local time** from the commit, so "3am" means 3am for you.
- **Lockfiles, `node_modules/`, build output, vendored and minified files** are left out of line counts.

## Sharing, and the part I can't fix

The report comes with share cards in three sizes (square 1080×1080, story 1080×1920, wide 1920×1080) and one button per network: Instagram post, Instagram story, X, LinkedIn, Threads and Bluesky.

On a phone, the button opens the share sheet with the image already attached. On a computer it can't: no network lets a website attach an image to a post through a link. So the button does the next best thing: it saves the PNG in the right size, copies a ready-made caption and opens the composer. You paste, attach and post. Instagram has no web composer at all, so there you send the image to your phone.

## Run it

You need Node 18 or newer and git. No GitHub account.

```bash title="terminal"
git clone https://github.com/allbdev/yearlog.git
cd yearlog
npm install
npm run yearlog
```

It asks which year, which folders hold your repos, which author emails are yours (your `git config` identity comes pre-selected), the name to show and whether to hide repo names. Then it opens the report in your browser.

## Come break it

It's MIT, plain Node ES modules, one dependency and no build step. Achievements are small objects in `src/achievements.js`, so adding one is a good first PR. If you use a coding agent, point it at `AGENTS.md`.

The repo is at [github.com/allbdev/yearlog](https://github.com/allbdev/yearlog). If you post your card, I want to see it.
