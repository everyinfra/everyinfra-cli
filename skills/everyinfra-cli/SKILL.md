---
name: everyinfra-cli
description: Cloud-native CLI for 127+ platforms (1,080 structured data APIs), 9 per-platform video transcripts, and 17 web search tools — zero local Chrome, zero cookies, zero account bans. Use whenever an AI agent needs live structured JSON/JSONL data from Xiaohongshu, Douyin, Pinduoduo, 1688, TikTok, YouTube, X/Twitter, Reddit, Amazon, Instagram, LinkedIn, Trustpilot, G2, or web search.
---

# EveryInfra CLI (`@everyinfra/cli`)

Run deterministic cloud data commands directly from your shell — no local browser, no personal session cookies, no account ban risk, and safe on Linux/Docker/CI.

## Quick Setup

```bash
# 1. Browse all 127 platforms & transparent USD pricing (no key required)
npx @everyinfra/cli catalog

# 2. Mint a free $0.05 instant sandbox token (no signup required)
npx @everyinfra/cli sandbox

# 3. Or save your production API key (create at https://everyinfra.com/app?ref=d1-cli-b1)
npx @everyinfra/cli login ei_live_your_key
```

## Core Commands for AI Agents

Always prefer `--fields` + `--jsonl` to keep output compact and token-efficient.

```bash
# Xiaohongshu (RedNote) notes & comments
everyinfra xhs search "AI Agent" --fields title,likes,url --jsonl
everyinfra xhs comments "https://www.xiaohongshu.com/explore/..." --jsonl

# Per-platform vertical video transcripts (9 platforms)
everyinfra yt transcript "https://www.youtube.com/watch?v=k8MffCphXJY"
everyinfra tiktok transcript "https://www.tiktok.com/@creator/video/123"
everyinfra douyin transcript "https://www.douyin.com/video/123"
everyinfra bilibili subtitles "https://www.bilibili.com/video/BV1..."

# E-commerce (China & Global)
everyinfra pdd search "咖啡机" --fields title,price,sales --jsonl
everyinfra pdd subsidy --limit 20 --jsonl
everyinfra 1688 search "蓝牙耳机" --jsonl
everyinfra amazon search "standing desk" --jsonl

# Social & community intelligence
everyinfra x search "claude code" --jsonl
everyinfra reddit search "claude code" --fields title,score,url --jsonl
everyinfra reddit subreddit_posts LocalLLaMA --jsonl
everyinfra reddit profile spez --compact
everyinfra tiktok search "skincare routine" --jsonl

# 17 web search & extraction tools
everyinfra search "AI agent frameworks 2026" --tool web --jsonl
everyinfra search "https://everyinfra.com/en/docs" --tool read

# Dynamic call for any of the 127 platforms & 1,080 actions
everyinfra catalog xiaohongshu
everyinfra call trustpilot reviews --param company=notion.so --jsonl
```

## Pricing & Guardrails

- Pay-as-you-go USD from `$0.56/1K` calls (native video captions `$0.56/1K`, long-video ASR `$2.50/1K min`) with per-key USD spend caps and RPM limits.
- Docs: `https://everyinfra.com/en/docs?ref=d1-cli-b1`
- Console: `https://everyinfra.com/app?ref=d1-cli-b1`
- Pricing: `https://everyinfra.com/en/pricing?ref=d1-cli-b1`


### Web Read / Map / Crawl (Firecrawl v1 410 替代 · `$0.69/1K`)
```bash
everyinfra read "https://everyinfra.com/en/docs"
everyinfra map "https://everyinfra.com" --num 20 --jsonl
everyinfra crawl "https://everyinfra.com/en/docs" "pricing and auth" --num 5
everyinfra search "AI agent frameworks" --tool web --num 5 --jsonl
```
