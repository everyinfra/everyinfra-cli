---
name: ecommerce-data-cli
description: Cloud CLI skill for structured e-commerce product search, pricing, reviews, and bestseller data across Pinduoduo, 1688, Amazon, Taobao, JD, and Shopee via @everyinfra/cli — deterministic JSONL output, zero Chrome, pay-as-you-go USD.
---

# E-Commerce Data CLI (`@everyinfra/cli`)

Compare product catalogs, reviews, subsidies, and bestsellers across Pinduoduo, 1688, Amazon, Taobao, JD, and Shopee in one shell workflow.

## Quick Setup

```bash
npx @everyinfra/cli sandbox
# Agent key guide: https://everyinfra.com/auth.md
# Free compact catalog: https://api.everyinfra.com/api/v1/social/catalog?compact=1
# Direct REST (always include /api prefix; 1688 slug is alibaba1688):
#   POST https://api.everyinfra.com/api/v1/social
#   POST https://api.everyinfra.com/api/v1/search
# Console: https://everyinfra.com/app?ref=d1-cli-ecom-b1&ui_locales=en
```

## Verified Commands

```bash
# Pinduoduo search, subsidy products, trending searches & reviews
everyinfra pdd search "咖啡机" --fields title,price,sales --jsonl
everyinfra pdd subsidy --limit 20 --jsonl
everyinfra pdd trending --limit 20 --jsonl
everyinfra pdd reviews <product_id> --jsonl

# 1688 wholesale sourcing & Amazon search/reviews
everyinfra 1688 search "蓝牙耳机" --jsonl
everyinfra amazon search "standing desk" --fields title,price,url --jsonl
everyinfra amazon bestsellers "ergonomic chair" --jsonl

# Inspect all live endpoints & transparent USD prices
everyinfra catalog pinduoduo
everyinfra catalog amazon
```

Docs: `https://everyinfra.com/en/pinduoduo-api?ref=d1-cli-ecom-b1` · `https://everyinfra.com/en/docs?ref=d1-cli-ecom-b1`
