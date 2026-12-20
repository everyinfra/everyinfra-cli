# EveryInfra CLI (`@everyinfra/cli`)

> **One cloud CLI for 126+ platforms (954 structured data APIs), 9 per-platform video transcripts & 17 web search tools.**
> **Zero local Chrome. Zero personal cookies. Zero account bans. Runs anywhere — Linux, Docker, CI, Claude Code, Cursor, Codex, and OpenClaw.**

[![npm version](https://img.shields.io/npm/v/@everyinfra/cli?style=flat-square)](https://www.npmjs.com/package/@everyinfra/cli)
[![PyPI version](https://img.shields.io/pypi/v/everyinfra-cli?style=flat-square)](https://pypi.org/project/everyinfra-cli/)
[![中文文档](https://img.shields.io/badge/docs-%E4%B8%AD%E6%96%87-0F766E?style=flat-square)](./README.zh-CN.md)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](./LICENSE)

![EveryInfra CLI Demo](./assets/demo.gif)

---

## Why Cloud CLI Instead of Local Browser / Cookie Scrapers?

Local browser CLIs are great on a laptop, until you deploy to a headless Linux server, hit rate limits, or risk locking your personal Xiaohongshu / X / LinkedIn / Douyin account.

| Dimension | Local Browser / Cookie CLI | **EveryInfra Cloud CLI (`@everyinfra/cli`)** |
|---|---|---|
| **Local Chrome / Extension** | Required (desktop session) | **None** — zero runtime dependencies, <40ms cold start |
| **Personal Account Cookies** | Reuses your logged-in accounts | **None** — never touches your personal logins or cookies |
| **Headless Linux / Docker / CI** | Fragile / heavy RAM | **Native** — works in any container, cron job, or GitHub Action |
| **Platform Coverage** | Breaks when DOM selectors change | **126+ platforms / 954 structured APIs** maintained in the cloud |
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

### 2. Try for free with `$0.05` sandbox credit (no signup required)

```bash
everyinfra sandbox
```

Or create a production API key at **[everyinfra.com/app](https://everyinfra.com/app?ref=d1-cli-b1)** and save it:

```bash
everyinfra login ei_live_your_api_key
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

# 17 web search & page extraction tools
everyinfra search "AI agent frameworks 2026" --tool web --jsonl
everyinfra search "https://everyinfra.com/en/docs" --tool read

# Dynamic call for ANY of the 126 platforms & 954 capabilities
everyinfra catalog xiaohongshu
everyinfra call trustpilot reviews --param company=notion.so --jsonl
```

---

## Install as an AI Agent Skill (Claude Code / Cursor / Codex / OpenClaw)

Ship [`skills/`](./skills/everyinfra-cli/SKILL.md) (6 focused skills: `everyinfra-cli`, `xiaohongshu-data`, `youtube-transcript`, `douyin-tiktok-data`, `ecommerce-data-cli`, `reddit-x-research`) straight into your coding agent so it automatically reaches for `everyinfra` whenever you ask for live social, e-commerce, transcript, or web research data:

```bash
npx skills add everyinfra/everyinfra-cli
```

Or inspect the bundled skill file anytime:

```bash
everyinfra skill print
```

---

## Built for Production Pipelines & AI Agents

- **Deterministic JSON envelope**: `{ "ok": true, "platform": "...", "action": "...", "data": ... }`
- **Token-saving `--fields` + `--jsonl`**: project only the keys your LLM needs (`--fields title,likes,url`) and stream 1 JSON object per line into `jq`, `xargs`, or agent context windows.
- **Built-in resilience**: automatic `Idempotency-Key` headers, exponential backoff on `429`/`502`/`503`/`504`, and automatic `202` async `job_id` polling (`--async` to return immediately).
- **Transparent USD pricing**: from **`$0.56/1K`** calls (native video captions `$0.56/1K`, long-video ASR `$2.50/1K min`), with per-key USD spend caps and RPM limits.

## Links

- **Get an API Key**: [https://everyinfra.com/app?ref=d1-cli-b1](https://everyinfra.com/app?ref=d1-cli-b1)
- **Full API Documentation (126 Platforms / 954 APIs)**: [https://everyinfra.com/en/docs?ref=d1-cli-b1](https://everyinfra.com/en/docs?ref=d1-cli-b1)
- **Transparent USD Pricing**: [https://everyinfra.com/en/pricing?ref=d1-cli-b1](https://everyinfra.com/en/pricing?ref=d1-cli-b1)
- **Remote MCP Server**: [https://everyinfra.com/en/mcp-server?ref=d1-cli-b1](https://everyinfra.com/en/mcp-server?ref=d1-cli-b1)

## License

MIT
