---
name: xiaohongshu-data
description: Cloud CLI skill for structured Xiaohongshu (RedNote) public data — note search, note details, comments, batch comment export, and creator profiles via @everyinfra/cli with zero local Chrome, zero personal cookies, and zero account bans.
---

# Xiaohongshu (RedNote) Data CLI (`@everyinfra/cli`)

Fetch structured Xiaohongshu notes, comments, and profiles directly in JSON/JSONL without running local Chrome or risking personal cookies.

## Quick Setup

```bash
# Instant sandbox trial key (no signup)
npx @everyinfra/cli sandbox
# Or production key: https://everyinfra.com/app?ref=d1-cli-xhs-b1
npx @everyinfra/cli login ei_live_your_key
```

## Verified Commands

```bash
# Search Xiaohongshu notes with compact JSONL output
everyinfra xhs search "AI Agent" --fields title,likes,url --jsonl

# Inspect note details or comments
everyinfra xhs note "https://www.xiaohongshu.com/explore/..."
everyinfra xhs comments "https://www.xiaohongshu.com/explore/..." --jsonl

# Batch comments across multiple notes
everyinfra xhs comments_batch "https://www.xiaohongshu.com/explore/id1,https://www.xiaohongshu.com/explore/id2" --jsonl

# Creator profile by user_id
everyinfra xhs profile <user_id>

# Browse all 23 live Xiaohongshu endpoints & transparent USD pricing ($5.56/1K+)
everyinfra catalog xiaohongshu
```

Docs: `https://everyinfra.com/en/xiaohongshu-api?ref=d1-cli-xhs-b1`
