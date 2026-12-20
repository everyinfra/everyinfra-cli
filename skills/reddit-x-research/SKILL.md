---
name: reddit-x-research
description: Pull structured Reddit posts, subreddit feeds, profiles, X/Twitter searches, Trustpilot reviews, and 17 web search tools via @everyinfra/cli — compact JSON/JSONL for AI agents with zero local browser or cookies.
---

# Reddit, X & Web Research CLI (`@everyinfra/cli`)

Run real-time community research, Voice-of-Customer (VoC) analysis, and web search directly from Claude Code, Cursor, or CI.

## Quick Setup

```bash
npx @everyinfra/cli sandbox
# Or production key: https://everyinfra.com/app?ref=d1-cli-res-b1
```

## Verified Commands

```bash
# Reddit search, subreddit feeds & user profiles
everyinfra reddit search "claude code" --fields title,url --jsonl
everyinfra reddit subreddit_posts LocalLLaMA --fields title,url --jsonl
everyinfra reddit profile spez --compact

# X / Twitter live search & profiles
everyinfra x search "claude code" --jsonl
everyinfra x profile sama --compact

# Trustpilot reviews & 17 web search tools
everyinfra call trustpilot reviews notion.so --jsonl
everyinfra search "AI agent frameworks 2026" --tool web --jsonl
everyinfra search "https://everyinfra.com/en/docs" --tool read
```

Docs: `https://everyinfra.com/en/docs?ref=d1-cli-res-b1`
