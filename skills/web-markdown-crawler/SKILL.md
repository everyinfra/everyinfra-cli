---
name: web-markdown-crawler
description: Extract clean Markdown, map site URLs, crawl multi-page docs, and run live web/news/forum/scholar search via EveryInfra CLI ($0.69/1K, pay-as-you-go USD) — drop-in replacement for Firecrawl v1 HTTP 410 workflows with zero local headless browser.
---

# Web Markdown, Sitemap & Crawl CLI (`everyinfra`)

Use this skill when the user needs to scrape a webpage to clean Markdown/text, map a site's URLs, crawl documentation pages, or migrate broken Firecrawl v1 (`/v1/scrape`, `/v1/map`, `/v1/crawl`, `/v1/search`) scripts returning HTTP 410.

## Quick Setup (Zero Signup Trial)

```bash
# Node (zero runtime deps)
npx @everyinfra/cli sandbox

# Or Python (zero deps)
uvx --from everyinfra-cli everyinfra sandbox
```

Production keys with per-key USD spend caps and RPM limits: https://everyinfra.com/app?ref=d1-fc410-cli-b1

## Drop-In Commands (USD 0.69/1K per call)

```bash
# Single page -> clean text/Markdown (replaces Firecrawl /v1/scrape)
everyinfra read "https://everyinfra.com/en/docs"
everyinfra scrape "https://everyinfra.com/en/docs"

# Site URL map (replaces Firecrawl /v1/map)
everyinfra map "https://everyinfra.com" --num 20 --jsonl

# Multi-page site crawl with natural-language instructions (replaces Firecrawl /v1/crawl)
everyinfra crawl "https://everyinfra.com/en/docs" "authentication and rate limits" --num 5

# Live web, news, forum, scholar, and semantic search (replaces Firecrawl /v1/search)
everyinfra search "agentic web scraping benchmarks 2026" --tool web --num 5 --jsonl
everyinfra search "firecrawl v1 410 migration" --tool forum --num 5 --jsonl
everyinfra search "LLM context compression" --tool scholar --num 5 --jsonl
```

## Direct REST Equivalent (`POST https://api.everyinfra.com/api/v1/search`)

| Legacy Firecrawl v1 Endpoint | EveryInfra REST Body (`POST /api/v1/search`) | Pricing (USD) |
|---|---|---|
| `POST /v1/scrape` | `{"tool": "read", "url": "https://..."}` | `$0.69 / 1K` |
| `POST /v1/map` | `{"tool": "map", "url": "https://...", "num": 20}` | `$0.69 / 1K` |
| `POST /v1/crawl` | `{"tool": "crawl", "url": "https://...", "num": 5, "instructions": "..."}` | `$0.69 / 1K` |
| `POST /v1/search` | `{"tool": "web", "q": "...", "num": 5}` | `$0.69 / 1K` |

Docs & full 17-tool search reference: https://everyinfra.com/en/docs?ref=d1-fc410-cli-b1
