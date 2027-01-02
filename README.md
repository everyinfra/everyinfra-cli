<p align="center">

> **⚡ Get Running in 30 Seconds (`184` platforms / `1,914` Data & SEO/GEO APIs + `17` AI search · Failed synchronous calls are not charged)**: [🔑 Get API Key (Console)](https://everyinfra.com/app?ref=d1-cli-app-1227) · [⚡ Instant Prepaid Key ($10+)](https://everyinfra.com/en/prepaid?ref=d1-cli-pre-1227) · [💲 Pricing (USD)](https://everyinfra.com/en/pricing?ref=d1-cli-price-1227) · [🤖 Remote MCP Server](https://everyinfra.com/en/mcp-server?ref=d1-cli-mcp-1227)
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/d1-everyinfra-cli-banner-1280x640-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./assets/d1-everyinfra-cli-banner-1280x640-light.png">
    <img alt="EveryInfra CLI — Cloud-native structured data for 184 platforms" src="./assets/d1-everyinfra-cli-banner-1280x640-light.png" width="100%">
  </picture>
</p>

# EveryInfra CLI (`@everyinfra/cli`)

[![n8n Official Verified Node Partner](https://img.shields.io/badge/n8n-Verified%20Node%20Partner-EA4B71?style=flat-square&logo=n8n&logoColor=white)](https://badges.n8n.io/954ad268-fdc3-4491-8810-1a9c19dab55f) [![EveryInfra MCP Server](https://glama.ai/mcp/servers/everyinfra/everyinfra-agent-plugins/badges/score.svg)](https://glama.ai/mcp/servers/everyinfra/everyinfra-agent-plugins)

> **One cloud CLI for 184 platforms (1,914 structured data APIs across 11 categories), 9 per-platform video transcripts & 17 web read/map/crawl/search tools.**
> **No-signup Bearer API key from `$10 USD` in seconds**: [everyinfra.com/en/prepaid](https://everyinfra.com/en/prepaid?ref=d1-payfirst-cli-b1) · Autonomous agents: read [everyinfra.com/auth.md](https://everyinfra.com/auth.md) (`POST /api/v1/prepaid-keys`).
> **Zero local Chrome. Zero personal cookies. Zero account bans. Runs anywhere — Linux, Docker, CI, Claude Code, Cursor, Codex, and OpenClaw.**

[![npm version](https://img.shields.io/npm/v/@everyinfra/cli?style=flat-square)](https://www.npmjs.com/package/@everyinfra/cli)
[![PyPI version](https://img.shields.io/pypi/v/everyinfra-cli?style=flat-square)](https://pypi.org/project/everyinfra-cli/)
[![Official Chrome Extension](https://img.shields.io/badge/Chrome_Extension-Page_Data_to_JSON_%26_MCP-4285F4?style=flat-square&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/gnmkblkcbedikacekhcbjklafgdifknk)
[![Official Firefox Add-on](https://img.shields.io/badge/Firefox_Add--on-Page_Data_to_JSON_%26_MCP-FF7139?style=flat-square&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/addon/everyinfra-json-mcp/)
[![GitMCP Docs](https://img.shields.io/badge/GitMCP-Agent_Docs-111827?style=flat-square)](https://gitmcp.io/everyinfra/everyinfra-cli)
[![DeepWiki](https://img.shields.io/badge/DeepWiki-AI_Code_Wiki-0F172A?style=flat-square)](https://deepwiki.com/everyinfra/everyinfra-cli)
[![中文文档](https://img.shields.io/badge/docs-%E4%B8%AD%E6%96%87-0F766E?style=flat-square)](./README.zh-CN.md)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](./LICENSE)

![EveryInfra CLI Demo](./assets/demo.gif)

---

## 30-Second Commercial Workflows (Copy-Paste ROI Commands)

Automate high-ROI public-data pipelines straight from your terminal, cron, or AI coding agent (pay-as-you-go USD from `$0.56/1K`, no-signup key at [everyinfra.com/en/prepaid](https://everyinfra.com/en/prepaid?ref=d1-mm-cli-b1)):

```bash
# MM-01 · High-Intent Lead Hunting (<$1 per batch -> B2B/agency CRM)
everyinfra reddit search "looking for scraping api alternative" --jsonl

# MM-02 · Competitor Ad Spy Radar (facebook/ads $0.0118/call — replace $100-$300/mo AdSpy)
everyinfra call facebook ads --json '{"keyword":"AI workflow","country":"US"}' --jsonl

# MM-03 · E-Commerce Arbitrage & Review Gaps (1688 slug: alibaba1688 vs Amazon)
everyinfra call alibaba1688 search --json '{"keyword":"portable espresso maker"}' --jsonl

# MM-04 · 24/7 Viral Creator Transcript Monitor ($0.56/1K native captions, 9 platforms)
everyinfra yt transcript "https://www.youtube.com/watch?v=k8MffCphXJY"

# MM-06 · 95%+ Margin AI Agency Delivery Stack (install into 10 coding agents in 1 command)
everyinfra setup --agent all
```

---

## Why Cloud CLI Instead of Local Browser / Cookie Scrapers?

Local browser CLIs are great on a laptop, until you deploy to a headless Linux server, hit rate limits, or risk locking your personal Xiaohongshu / X / LinkedIn / Douyin account.

| Dimension | Local Browser / Cookie CLI | **EveryInfra Cloud CLI (`@everyinfra/cli`)** |
|---|---|---|
| **Local Chrome / Extension** | Required (desktop session) | **None** — zero runtime dependencies, <40ms cold start |
| **Personal Account Cookies** | Reuses your logged-in accounts | **None** — never touches your personal logins or cookies |
| **Headless Linux / Docker / CI** | Fragile / heavy RAM | **Native** — works in any container, cron job, or GitHub Action |
| **Platform Coverage** | Breaks when DOM selectors change | **184 platforms / 1,914 structured APIs** maintained in the cloud |
| **Agent Ergonomics** | Varies by adapter | **Deterministic JSON / `--jsonl` / `--fields`** + built-in `SKILL.md` |
| **Pricing & Spend Control** | Free locally, high maintenance | **Pay-as-you-go USD from `$0.56/1K`** + per-key USD caps & RPM limits |

---

## 30-Second Quickstart

### 1. Run immediately (Node.js `>=18` or Python `uvx`)

```bash
# Node.js (zero install)
npx @everyinfra/cli catalog

# Or install globally (gives both `everyinfra` and `ei` commands)
npm i -g @everyinfra/cli

# Or Python (zero dependencies)
uvx --from everyinfra-cli everyinfra catalog
# Or: pip install everyinfra-cli && everyinfra catalog
```

### 2. Try with a zero-signup sandbox trial key

```bash
everyinfra sandbox
```

Or grab a **no-signup Bearer API key from `$10 USD`** at **[everyinfra.com/en/prepaid](https://everyinfra.com/en/prepaid?ref=d1-payfirst-cli-b1)** (autonomous agents: **[everyinfra.com/auth.md](https://everyinfra.com/auth.md)** / `POST /api/v1/prepaid-keys`; full console at **[everyinfra.com/app](https://everyinfra.com/app?ref=d1-cli-b1&ui_locales=en)**) and save it:

```bash
everyinfra login <your-everyinfra-api-key>
```

### 3. Pull clean JSON / JSONL straight into `jq` or your AI agent

```bash
# Xiaohongshu (RedNote) notes -> compact JSONL for agents
everyinfra xhs search "AI Agent" --fields title,likes,url --jsonl

# Per-platform vertical video transcripts (9 platforms)
everyinfra yt transcript "https://www.youtube.com/watch?v=k8MffCphXJY"
everyinfra tiktok transcript "https://www.tiktok.com/@creator/video/123"
everyinfra douyin transcript "https://www.douyin.com/video/123"
everyinfra bilibili subtitles "https://www.bilibili.com/video/BV1..."

# China & global e-commerce
everyinfra pdd search "咖啡机" --fields title,price,sales --jsonl
everyinfra 1688 search "蓝牙耳机" --jsonl
everyinfra amazon search "standing desk" --jsonl

# Social, community & B2B intelligence
everyinfra x search "claude code" --jsonl
everyinfra reddit search "claude code" --fields title,score,url --jsonl
everyinfra reddit subreddit_posts LocalLLaMA --jsonl
everyinfra douyin search "露营装备" --jsonl

# 17 web read, sitemap, crawl & search tools ($0.69/1K — drop-in replacement for Firecrawl v1 HTTP 410)
everyinfra read "https://everyinfra.com/en/docs"
everyinfra map "https://everyinfra.com" --num 20 --jsonl
everyinfra crawl "https://everyinfra.com/en/docs" "pricing and auth guides" --num 5
everyinfra search "AI agent frameworks 2026" --tool web --num 5 --jsonl

# Dynamic call for ANY of the 184 platforms & 1,914 capabilities
everyinfra catalog xiaohongshu
everyinfra call trustpilot reviews --param company=notion.so --jsonl
```

### 4. Direct REST / `curl` Reference (Always include the `/api` prefix)

```bash
# Free compact catalog (184 platforms, 1,914 capabilities, live USD pricing)
curl -s "https://api.everyinfra.com/api/v1/social/catalog?compact=1"

# Platform structured data (note: 1688 platform slug is `alibaba1688`)
curl -s -X POST "https://api.everyinfra.com/api/v1/social" \
  -H "Authorization: Bearer $EVERYINFRA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"platform":"alibaba1688","action":"search","params":{"keyword":"蓝牙耳机"}}'

# 17 web search, read, map & crawl tools
curl -s -X POST "https://api.everyinfra.com/api/v1/search" \
  -H "Authorization: Bearer $EVERYINFRA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"tool":"web","q":"AI agent frameworks 2026","num":5}'
```

Need an API key programmatically for an AI agent? Read [https://everyinfra.com/auth.md](https://everyinfra.com/auth.md).

---

## Migrating from Firecrawl v1 HTTP 410? (`$0.69 / 1K`, Pay-As-You-Go USD)

| Legacy Firecrawl v1 | EveryInfra CLI (`$0.69 / 1K`) | REST (`POST /api/v1/search`) |
|---|---|---|
| `/v1/scrape` | `everyinfra read <url>` (or `scrape`) | `{"tool":"read","url":"..."}` |
| `/v1/map` | `everyinfra map <url> --num 20` | `{"tool":"map","url":"...","num":20}` |
| `/v1/crawl` | `everyinfra crawl <url> "docs" --num 5` | `{"tool":"crawl","url":"...","num":5,"instructions":"docs"}` |
| `/v1/search` | `everyinfra search "<q>" --tool web --num 5` | `{"tool":"web","q":"...","num":5}` |

---

## Install as an AI Agent Skill (10 Coding Agents in One Command)

Ship [`skills/`](./skills/everyinfra-cli/SKILL.md) (**8 focused skills**: `everyinfra-cli`, `agent-onboarding`, `xiaohongshu-data`, `youtube-transcript`, `douyin-tiktok-data`, `ecommerce-data-cli`, `reddit-x-research`, `web-markdown-crawler`) straight into **Claude Code, Cursor, Codex, Windsurf, Gemini CLI, Antigravity, Amp, Zed, Hermes Agent, or OpenClaw**:

```bash
# Universal skills.sh installer
npx skills add everyinfra/everyinfra-cli

# Or one-command multi-agent setup (supports claude, cursor, codex, windsurf, gemini, antigravity, amp, zed, hermes, openclaw, all)
npx @everyinfra/cli setup --agent hermes
npx @everyinfra/cli setup --agent all --dry-run
```

Or inspect the bundled skill file anytime:

```bash
everyinfra skill print
```

---

## Built for Production Pipelines & AI Agents

- **Deterministic JSON straight from the gateway (no LLM HTML-to-JSON parsing)**: `{ "ok": true, "platform": "...", "action": "...", "data": ... }` — stop burning model output tokens or paying for broken JSON retries when structured web data is what you actually need.
- **Token-saving `--fields` + `--jsonl`**: project only the keys your LLM needs (`--fields title,likes,url`) and stream 1 JSON object per line into `jq`, `xargs`, or agent context windows.
- **Built-in resilience (`Idempotency-Key` 24h)**: automatic `Idempotency-Key` headers prevent double-charges across `429`/`502`/`503`/`504` exponential backoff retries, plus automatic `202` async `job_id` polling (`--async` to return immediately).
- **Transparent pure-USD pricing**: from **`$0.56/1K`** calls (native video captions `$0.56/1K`, long-video ASR `$2.50/1K min`), **Failed synchronous calls are not charged**, operated by **EveryInfra LLC**.

---

## Security, Budget Guards (`max_cost_usd` / `spend_limit_usd`) & Zero-Install Remote MCP

See [`examples/budget-guard-and-readonly-mcp/`](./examples/budget-guard-and-readonly-mcp/) (verified in CI by [`tests/budget-guard-mcp.test.mjs`](./tests/budget-guard-mcp.test.mjs)) for runnable Node.js ESM code covering all four production safeguards:

| Safeguard | Mechanism | Protection |
| --- | --- | --- |
| **Per-Call Hard Cap** | Top-level `max_cost_usd` on `POST /api/v1/social` | Returns `HTTP 422 max_cost_exceeded` at `$0.00` before execution (fail-fast, never retried) |
| **Per-Key Hard USD Ceiling** | `POST /api/v1/customer-keys` (`order_id`, `customer_id`, `spend_limit_usd`) + `/disable` | Isolates each developer laptop, CI runner, or customer to a strict USD limit without exposing your main balance |
| **24h Safe Retries** | Stable `Idempotency-Key` header | Prevents double-charges across transient `429`/`502`/`503`/`504` network retries |
| **Zero-Install Remote HTTPS MCP** | `POST https://api.everyinfra.com/mcp` (`api-cn.everyinfra.com/mcp`) | **10 fixed meta-tools** (`9/10` `readOnlyHint: true`, `10/10` `destructiveHint: false`); zero local `stdio` package install or host `.env`/`~/.ssh` access |

```bash
# Verify live MCP read-only annotations with zero install & no API key
curl -sS https://api.everyinfra.com/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}' \
| python3 -c 'import sys,json; ts=json.load(sys.stdin)["result"]["tools"]; ro=sum(t["annotations"]["readOnlyHint"] for t in ts); nd=sum(not t["annotations"]["destructiveHint"] for t in ts); print(f"tools={len(ts)} readOnly={ro}/{len(ts)} nonDestructive={nd}/{len(ts)}")'
```

Docs: [Per-Key USD Spend Limits](https://everyinfra.com/en/customer-keys?ref=d1-cli-sec-0102) · [Remote MCP Server](https://everyinfra.com/en/mcp-server?ref=d1-cli-sec-0102)

## Links

- **Get an API Key**: [https://everyinfra.com/app?ref=d1-cli-b1&ui_locales=en](https://everyinfra.com/app?ref=d1-cli-b1&ui_locales=en)
- **Agent Key Guide (`auth.md`)**: [https://everyinfra.com/auth.md](https://everyinfra.com/auth.md)
- **Free Compact Catalog JSON**: [https://api.everyinfra.com/api/v1/social/catalog?compact=1](https://api.everyinfra.com/api/v1/social/catalog?compact=1)
- **Full API Documentation (184 Platforms / 1,914 APIs)**: [https://everyinfra.com/en/docs?ref=d1-cli-b1](https://everyinfra.com/en/docs?ref=d1-cli-b1)
- **Transparent USD Pricing**: [https://everyinfra.com/en/pricing?ref=d1-cli-b1](https://everyinfra.com/en/pricing?ref=d1-cli-b1)
- **Remote MCP Server**: [https://everyinfra.com/en/mcp-server?ref=d1-cli-b1](https://everyinfra.com/en/mcp-server?ref=d1-cli-b1)
- **Official Browser Extensions (`EveryInfra: Page Data to JSON & MCP`)**: [Chrome Web Store](https://chromewebstore.google.com/detail/gnmkblkcbedikacekhcbjklafgdifknk) · [Firefox Add-ons](https://addons.mozilla.org/addon/everyinfra-json-mcp/)

## License

MIT
