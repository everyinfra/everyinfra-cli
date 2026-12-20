---
name: douyin-tiktok-data
description: Extract structured Douyin and TikTok videos, search results, comments, trending boards, and creator profiles via @everyinfra/cli — cloud-native JSON/JSONL with zero local Chrome and zero cookies.
---

# Douyin & TikTok Data CLI (`@everyinfra/cli`)

Query Douyin (62 capabilities) and TikTok (46 capabilities) structured public data directly from your shell or AI agent.

## Quick Setup

```bash
npx @everyinfra/cli sandbox
# Or production key: https://everyinfra.com/app?ref=d1-cli-short-b1
```

## Verified Commands

```bash
# Douyin search, trending boards, comments & transcripts
everyinfra douyin search "露营装备" --fields title,url --jsonl
everyinfra douyin trending --jsonl
everyinfra douyin comments "https://www.douyin.com/video/123" --jsonl

# TikTok search, creator profiles, comments & transcripts
everyinfra tiktok search "standing desk" --fields title,url --jsonl
everyinfra tiktok profile <username>
everyinfra tiktok comments "https://www.tiktok.com/@creator/video/123" --jsonl

# Inspect all live capabilities & USD pricing
everyinfra catalog douyin
everyinfra catalog tiktok
```

Docs: `https://everyinfra.com/en/tiktok-api?ref=d1-cli-short-b1` · `https://everyinfra.com/en/douyin-api?ref=d1-cli-short-b1`
