---
name: everyinfra-cli
description: Use when a coding agent needs live structured JSON/JSONL from 138 platforms (1,142 APIs: Xiaohongshu, Douyin, Pinduoduo, 1688, TikTok, YouTube, X, Reddit, Amazon, Instagram, LinkedIn, Google Maps), 9 per-platform video transcripts, or 17 web search/Markdown crawl tools — zero local Chrome, zero personal cookies, ~300 tokens vs 55K-token MCP bloat.
---

# EveryInfra Cloud CLI (`@everyinfra/cli`)

Run deterministic cloud data commands from any shell (Linux, Docker, CI, Claude Code, Cursor, Codex). Always prefer `--fields` + `--jsonl` to save context tokens.

## Agent Self-Setup (0-Friction Decision Tree)
1. **No key yet (instant $0.05 sandbox, zero signup)**: `npx @everyinfra/cli sandbox`
2. **Inspect any of 138 platforms & USD prices (free)**: `npx @everyinfra/cli catalog [platform]`
3. **Production key (pay-as-you-go from $0.56/1K, per-key USD caps & RPM limits)**: create at `https://everyinfra.com/app?ref=r1-i4-cli-skill-d` then `npx @everyinfra/cli login <ei_key>` (or `export EVERYINFRA_API_KEY=...`).

## Core One-Liners
```bash
# Web Markdown & search ($0.69/1K — Firecrawl v1 410 drop-in)
everyinfra read "https://everyinfra.com/en/docs"
everyinfra map "https://everyinfra.com" --num 20 --jsonl
everyinfra crawl "https://everyinfra.com/en/docs" "pricing" --num 5
everyinfra search "AI agent frameworks 2026" --tool web --num 5 --jsonl

# Social, e-commerce & video transcripts (9 platforms: $0.56/1K captions; $2.50/1K min ASR)
everyinfra xhs search "AI Agent" --fields title,likes,url --jsonl
everyinfra yt transcript "https://www.youtube.com/watch?v=k8MffCphXJY"
everyinfra pdd search "coffee" --fields title,price,sales --jsonl
everyinfra reddit search "claude code" --fields title,score,url --jsonl
everyinfra call <platform> <action> --param key=val --jsonl
```

Docs: `https://everyinfra.com/en/docs?ref=r1-i4-cli-skill-d` · Pricing: `https://everyinfra.com/en/pricing?ref=r1-i4-cli-skill-d`
