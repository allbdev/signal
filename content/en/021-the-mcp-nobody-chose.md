---
number: 21
type: post
title: "The MCP nobody chose"
date: 2026-12-09
excerpt: Coding agents are installing archived MCP servers because they remember the name from training. And almost nothing warns you.
tldr:
  - Glow Labs found agents installing archived MCP servers that will never get another security fix. In 98% of those cases, the package name came from the agent itself.
  - The deprecated packages have passed 17.3 million npm downloads since July 2025, and the usual security tools don't see it.
  - You have to know which MCP is being installed, where it comes from and how it runs. That can't come from the AI.
linkedin: |
  You ask your agent to set up a GitHub MCP. It does, it works, and the server it installed is archived and will never get another security fix.

  Glow Labs found this in real coding agent sessions and called it MCPhantom. In 98% of the cases where a deprecated server got installed, the name came from the agent itself, remembered from training.

  You have to know which MCP is being installed, where it comes from and how it runs. That can't come from the AI.

  The full write-up is on Signal.
tags: [ai]
related: 19
---

You ask your agent to set up a GitHub MCP. It does, it works, and the server it installed has been archived since May 2025 and will never get another security fix.

This isn't hypothetical. Glow Labs, the research team at Glow Security, went through real coding agent sessions and found this pattern. They called it MCPhantom.

## What they found

GitHub has its own MCP server. In the example Glow documented, the agent skipped it and installed an old Anthropic reference server it knew from training. The repository is archived and says no security updates are coming. The agent didn't read that.

The research only looked at sessions where a deprecated server was installed or suggested. In 98% of them, the package name came from the agent, not from the person asking. It showed up in Claude Code, Cursor, Codex CLI, Claude Cowork and Claude chat, with models from Anthropic, OpenAI and xAI.

Glow found four high-severity flaws in these old servers. The worst is in the Puppeteer server: a prompt injection is enough to get the agent running attacker-chosen commands instead of browsing. Nobody has seen it exploited yet. The report was closed as out of scope, because the code is archived and won't be fixed.

And people haven't stopped using them. The deprecated packages Glow counted have passed 17.3 million npm downloads since July 2025, and five of them are in npm's top 100 MCP packages.

## Why nobody sees it

These servers don't show up in any dependency manifest. To the EDR, it's a trusted Node process installing a public npm package because the agent asked, nothing unusual. Dependency scanners have no manifest to read, and the flaws have no CVEs. The only place the server shows up is the developer's machine.

Checking before installing doesn't fix it on its own either. In one session, the agent looked up npm, got the deprecation warning, installed the package anyway and didn't tell anyone.

## That can't come from the AI

Same point as always: you have to know what's being done. Which MCP is being installed, where it comes from and how it runs. That can't come from the AI.

The agent isn't lying. It remembers a name that made sense when it was trained. Glow's VP of R&D, Ophir Arie, describes the model's memory as a package manager with no deprecation feed. If nobody looks at what went into the config, nobody chose that server.

What Glow recommends is simple:

- Look through your MCP configs for deprecated `@modelcontextprotocol` servers.
- Switch to the service owner's official server where there is one.
- Approve one server per service.
- Make npm deprecation status part of how you approve a server.

Source: [Help Net Security, Nov 3, 2026](https://www.helpnetsecurity.com/2026/11/03/mcphantom-deprecated-mcp-servers/).
