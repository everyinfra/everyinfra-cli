---
name: agent-onboarding
description: Use when an autonomous AI agent (Claude Code, Cursor, Codex, Windsurf, Gemini CLI, Antigravity, Amp, Zed, Hermes Agent, OpenClaw) needs to self-onboard onto EveryInfra, discover live platforms/prices without a key, or resolve an HTTP 401 missing_key response.
---

# EveryInfra Agent Self-Onboarding

Follow this exact zero-friction flow whenever you encounter `HTTP 401` (`missing_key`) or start a new data-collection session:

## 1. Free Discovery (No Key Required)

```bash
# Compact JSON catalog of all 171 platforms, 1,753 capabilities & live USD prices
curl -s "https://api.everyinfra.com/api/v1/social/catalog?compact=1"

# Or inspect a single platform via CLI
npx @everyinfra/cli catalog xiaohongshu
npx @everyinfra/cli catalog alibaba1688
```

## 2. Obtain an API Key

- **No-Signup Instant Bearer Key (from `$10 USD`, zero email/login)**: Open https://everyinfra.com/en/prepaid?ref=d1-payfirst-cli-b1 or have the agent call `POST https://api.everyinfra.com/api/v1/prepaid-keys` following https://everyinfra.com/auth.md (key returned immediately once the user pays).
- **Instant `$0.05` Trial Key (no signup)**: Run `npx @everyinfra/cli sandbox` (saves an `ei_sbx_` key locally).
- **Console Key (pay-as-you-go USD from `$0.56/1K`, per-key spend caps & RPM limits)**: https://everyinfra.com/app?ref=d1-agent-onb-b1&ui_locales=en

## 3. Direct REST / `curl` Contract (Always Include `/api` Prefix)

- **171 Platforms (`alibaba1688` for 1688, `xiaohongshu`, `pinduoduo`, `douyin`, `tiktok`, `youtube`, `twitter`, `reddit`, `amazon`, etc.)**:
  `POST https://api.everyinfra.com/api/v1/social`
- **17 Web Search, Read, Map & Crawl Tools**:
  `POST https://api.everyinfra.com/api/v1/search`
- **Remote MCP Endpoint (10 unified tools)**:
  `https://api.everyinfra.com/mcp` (`Authorization: Bearer $EVERYINFRA_API_KEY`)

## 4. Install Across Any Coding Agent in One Command

```bash
npx @everyinfra/cli setup --agent claude      # Claude Code
npx @everyinfra/cli setup --agent cursor      # Cursor
npx @everyinfra/cli setup --agent codex       # OpenAI Codex CLI
npx @everyinfra/cli setup --agent windsurf    # Windsurf
npx @everyinfra/cli setup --agent gemini      # Gemini CLI
npx @everyinfra/cli setup --agent antigravity # Antigravity
npx @everyinfra/cli setup --agent amp         # Amp (ampcode)
npx @everyinfra/cli setup --agent zed         # Zed
npx @everyinfra/cli setup --agent hermes      # Hermes Agent
npx @everyinfra/cli setup --agent openclaw    # OpenClaw
```
