---
name: youtube-transcript
description: Extract per-platform vertical video transcripts and subtitles from YouTube, TikTok, Douyin, Bilibili, X/Twitter, Reddit, Facebook, LinkedIn, and Youku via @everyinfra/cli — clean JSON output, zero local browser, pay-as-you-go USD from $0.56/1K.
---

# Per-Platform Video Transcript CLI (`@everyinfra/cli`)

Pull clean video transcripts and subtitles across 9 platforms straight into your terminal, LLM prompt, or RAG pipeline.

## Quick Setup

```bash
npx @everyinfra/cli sandbox
# Or production key: https://everyinfra.com/app?ref=d1-cli-yt-b1
```

## Verified Commands (Per-Platform Vertical Endpoints)

```bash
# YouTube native captions ($0.56/1K) or long-video ASR ($2.50/1K min)
everyinfra yt transcript "https://www.youtube.com/watch?v=k8MffCphXJY" --compact

# TikTok, Douyin, and Bilibili vertical endpoints
everyinfra tiktok transcript "https://www.tiktok.com/@creator/video/123"
everyinfra douyin transcript "https://www.douyin.com/video/123"
everyinfra bilibili subtitles "https://www.bilibili.com/video/BV1..."

# X/Twitter and Reddit video transcripts
everyinfra x transcript "https://x.com/user/status/123"
everyinfra reddit transcript "https://www.reddit.com/r/LocalLLaMA/comments/..."
```

Docs: `https://everyinfra.com/en/youtube-api?ref=d1-cli-yt-b1`
