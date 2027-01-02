---
name: everyinfra-cli
description: Use when a coding agent needs live structured JSON/JSONL from 184 platforms (1,913 APIs: Xiaohongshu, Douyin, Pinduoduo, 1688/alibaba1688, TikTok, YouTube, X, Reddit, Amazon, Instagram, LinkedIn, Google Maps), 9 per-platform video transcripts, or 17 web search/Markdown crawl tools — zero local Chrome, zero personal cookies, ~350 tokens vs 55K-token MCP bloat.
---

# EveryInfra Cloud CLI (`@everyinfra/cli`)

Run deterministic cloud data commands from any shell (Linux, Docker, CI, Claude Code, Cursor, Codex). Always prefer `--fields` + `--jsonl` to save context tokens.

## Agent Self-Setup (0-Friction Decision Tree)
1. **No key yet? Read the agent key guide**: https://everyinfra.com/en/prepaid?ref=d1-payfirst-py-b1 or https://everyinfra.com/auth.md (`POST /api/v1/prepaid-keys`) (or run `npx @everyinfra/cli sandbox` for an instant 24h no-signup sandbox key).
2. **Free compact catalog (184 platforms, 1,913 APIs, live USD prices)**: `GET https://api.everyinfra.com/api/v1/social/catalog?compact=1` or `npx @everyinfra/cli catalog [platform]`.
3. **Production key (pay-as-you-go from $0.56/1K, per-key USD caps & RPM limits)**: https://everyinfra.com/app?utm_source=pypi&utm_medium=cli&utm_campaign=d1-cli-py&arm=b1&ui_locales=en then `npx @everyinfra/cli login <ei_key>` (or `export EVERYINFRA_API_KEY=...`).

## Direct REST / `curl` Endpoints (Always include `/api` prefix)
- **Platform data (184 platforms; 1688 slug is `alibaba1688`)**: `POST https://api.everyinfra.com/api/v1/social`
- **Web search, read, map & crawl (17 tools)**: `POST https://api.everyinfra.com/api/v1/search`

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
everyinfra 1688 search "蓝牙耳机" --jsonl
everyinfra reddit search "claude code" --fields title,score,url --jsonl
everyinfra call <platform> <action> --param key=val --jsonl
```

Docs: https://everyinfra.com/en/docs?utm_source=pypi&utm_medium=cli&utm_campaign=d1-cli-py&arm=b1 · Pricing: https://everyinfra.com/en/pricing?utm_source=pypi&utm_medium=cli&utm_campaign=d1-cli-py&arm=b1
