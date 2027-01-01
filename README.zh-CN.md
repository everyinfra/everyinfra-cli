<p align="center">

> **⚡ 30 秒领 Key 开跑（`184` 平台 / `1,914` 数据与 SEO/GEO 接口 + `17` AI 搜索 · 同步调用失败不收费）**：[🔑 免费领 API Key (控制台)](https://everyinfra.com/app?ref=d1-cli-app-1227) · [⚡ 免注册秒买 Key ($10起)](https://everyinfra.com/prepaid?ref=d1-cli-pre-1227) · [💲 透明美元价目](https://everyinfra.com/pricing?ref=d1-cli-price-1227) · [🤖 远程 MCP](https://api.everyinfra.com/mcp-server?ref=d1-cli-mcp-1227)
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/d1-everyinfra-cli-banner-1280x640-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./assets/d1-everyinfra-cli-banner-1280x640-light.png">
    <img alt="EveryInfra CLI — 184 平台云端结构化数据命令行工具" src="./assets/d1-everyinfra-cli-banner-1280x640-light.png" width="100%">
  </picture>
</p>

# EveryInfra CLI（`@everyinfra/cli`）

[![n8n Official Verified Node Partner](https://img.shields.io/badge/n8n-Verified%20Node%20Partner-EA4B71?style=flat-square&logo=n8n&logoColor=white)](https://badges.n8n.io/954ad268-fdc3-4491-8810-1a9c19dab55f)

> **免注册先付 `$10` 美元秒拿 Bearer API Key**：[everyinfra.com/prepaid](https://everyinfra.com/prepaid?ref=d1-payfirst-cli-b1) · AI Agent 自主购 Key 指南：[everyinfra.com/auth.md](https://everyinfra.com/auth.md)（支持 `POST /api/v1/prepaid-keys`）。
> **不想在服务器挂本地 Chrome，也不想冒着封个人主号的风险倒腾浏览器 Cookie？**
> **一行云端 CLI 直调 184 平台（1,914 项结构化数据能力）、9 平台垂直视频字幕/转写与 17 种全网搜索——输出干净 JSON / JSONL，原生喂给 Claude Code、Cursor、Codex、OpenClaw 与 Linux/Docker 定时任务。**

[![npm version](https://img.shields.io/npm/v/@everyinfra/cli?style=flat-square)](https://www.npmjs.com/package/@everyinfra/cli)
[![PyPI version](https://img.shields.io/pypi/v/everyinfra-cli?style=flat-square)](https://pypi.org/project/everyinfra-cli/)
[![官方 Chrome 扩展](https://img.shields.io/badge/Chrome_扩展-Page_Data_to_JSON_%26_MCP-4285F4?style=flat-square&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/gnmkblkcbedikacekhcbjklafgdifknk)
[![官方 Firefox 扩展](https://img.shields.io/badge/Firefox_扩展-Page_Data_to_JSON_%26_MCP-FF7139?style=flat-square&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/addon/everyinfra-json-mcp/)
[![DeepWiki](https://img.shields.io/badge/DeepWiki-AI_%E4%BB%A3%E7%A0%81%E7%9F%A5%E8%AF%86%E5%BA%93-0F172A?style=flat-square)](https://deepwiki.com/everyinfra/everyinfra-cli)
[![English README](https://img.shields.io/badge/docs-English-1D4ED8?style=flat-square)](./README.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](./LICENSE)

![EveryInfra CLI Demo](./assets/demo.gif)

---

## 30 秒直接跑通的 5 大商业变现命令（公开数据 · 纯 USD 按量）

不仅保硬核参数与 JSON Schema，直接复制下面 5 条命令即可落地高 ROI 业务流（免注册 `$10` 美元起直拿 Key：[everyinfra.com/prepaid](https://everyinfra.com/prepaid?ref=d1-mm-clizh-b1)）：

```bash
# MM-01 · 关键词精准捞客（API 花不到 $1 抓公开求购/替代帖进 CRM）
everyinfra xhs search "求推荐 AI 自动化工具" --fields title,likes,url --jsonl

# MM-02 · 竞品投流广告雷达（facebook/ads $0.0118/次，替代 $100-$300/月 AdSpy）
everyinfra call facebook ads --json '{"keyword":"AI workflow","country":"US"}' --jsonl

# MM-03 · 电商差评挖需求 & 1688 选品套利（1688 平台 ID 为 alibaba1688）
everyinfra call alibaba1688 search --json '{"keyword":"便携咖啡机"}' --jsonl

# MM-04 · 对标大号 24h 字幕拆解（9 平台原生字幕 $0.56/1K，月盯百号仅几美元）
everyinfra yt transcript "https://www.youtube.com/watch?v=k8MffCphXJY"

# MM-06 · AI 代理商 95%+ 高毛利交付底盘（一行同步 10 大 AI 编程宿主）
everyinfra setup --agent all
```

---

## 为什么选云端免维护 CLI，而不是本地浏览器 / Cookie 方案？

| 维度 | 本地浏览器 / Cookie CLI | **EveryInfra 云端 CLI（`@everyinfra/cli`）** |
|---|---|---|
| **本地 Chrome / 浏览器扩展** | 必须常驻桌面浏览器 | **零浏览器依赖**（零第三方 runtime 依赖，冷启动 <40ms） |
| **个人主号 Cookie 与封号风险** | 复用个人登录态，高频易风控 | **零个人 Cookie**，绝不触碰你的小红书/抖音/X/领英主号 |
| **Linux / Docker / CI 服务器运行** | 难部署、吃内存、掉登录态 | **原生无头运行**，任意容器、Cron 与 GitHub Actions 秒跑 |
| **覆盖平台与维护成本** | 页面改版即挂 | **云端维护 184 平台 / 1,914 项结构化接口**（含小红书/抖音/拼多多/1688(`alibaba1688`)/百度地图(`baidu_maps`)/TikTok/YouTube/Reddit/Amazon） |
| **AI Agent 喂食体验** | 格式不一 | **统一 `{ "ok": true, "data": ... }` + `--jsonl` + `--fields` 砍 Token** + 自带 `SKILL.md` |
| **透明美元按量计费** | 隐性维护与封号成本高 | **按量 USD `$0.56/1K` 起**，支持**单 Key 美元花费上限与 RPM 限流** |

---

## 30 秒上手

### 1. 一行安装或直接运行（Node.js `>=18` 或 Python `uvx`）

```bash
# Node.js 直接运行（零安装）
npx @everyinfra/cli catalog

# 全局安装（同时提供 `everyinfra` 与短别名 `ei`）
npm i -g @everyinfra/cli

# Python 零依赖版
uvx --from everyinfra-cli everyinfra catalog
# 或：pip install everyinfra-cli && everyinfra catalog
```

### 2. 零注册免费领 免注册沙盒体验 Key（1 秒实跑）

```bash
everyinfra sandbox
```

正式使用可在 **[EveryInfra 控制台](https://everyinfra.com/app?ref=d1-cli-b1)** 创建 API Key 并保存：

```bash
everyinfra login ei_live_your_api_key
```

### 3. 常用高频命令（直接管道接 `jq` 或交给 Agent）

```bash
# 小红书笔记搜索 + 字段裁剪 + JSONL 输出
everyinfra xhs search "AI Agent" --fields title,likes,url --jsonl

# 按平台垂直视频字幕/转写（支持 YouTube/TikTok/抖音/B站/X/Reddit/Facebook/LinkedIn/优酷 9 平台）
everyinfra yt transcript "https://www.youtube.com/watch?v=k8MffCphXJY"
everyinfra douyin transcript "https://www.douyin.com/video/123"
everyinfra bilibili subtitles "https://www.bilibili.com/video/BV1..."

# 电商选品与比价（拼多多 / 1688 / Amazon）
everyinfra pdd search "咖啡机" --fields title,price,sales --jsonl
everyinfra 1688 search "蓝牙耳机" --jsonl
everyinfra amazon search "standing desk" --jsonl

# 社媒舆情与痛点挖掘（X / TikTok / Reddit / 抖音）
everyinfra x search "claude code" --jsonl
everyinfra reddit search "claude code" --fields title,score,url --jsonl
everyinfra reddit subreddit_posts LocalLLaMA --jsonl
everyinfra douyin search "露营装备" --jsonl

# 17 种全网搜索与正文读取工具
everyinfra search "AI agent frameworks 2026" --tool web --jsonl
everyinfra search "https://everyinfra.com/en/docs" --tool read

# 动态调用全部 184 平台 / 1,914 能力（免 Key 紧凑目录：https://api.everyinfra.com/api/v1/social/catalog?compact=1）
everyinfra catalog xiaohongshu
everyinfra call trustpilot reviews --param company=notion.so --jsonl
```

### 4. 直连 REST / `curl` 端点（务必带 `/api` 前缀）

```bash
# 免 Key 紧凑目录（184 平台 / 1,914 能力 + 实时美元价）
curl -s "https://api.everyinfra.com/api/v1/social/catalog?compact=1"

# 平台结构化数据（1688 真 slug 为 alibaba1688）
curl -s -X POST "https://api.everyinfra.com/api/v1/social" \
  -H "Authorization: Bearer $EVERYINFRA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"platform":"alibaba1688","action":"search","params":{"keyword":"蓝牙耳机"}}'

# 17 种全网搜索 / 正文读取 / 爬取
curl -s -X POST "https://api.everyinfra.com/api/v1/search" \
  -H "Authorization: Bearer $EVERYINFRA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"tool":"web","q":"AI agent frameworks 2026","num":5}'
```

Agent 无 Key 获取指南：[https://everyinfra.com/auth.md](https://everyinfra.com/auth.md)

---

## 一行装进 Claude Code / Cursor / Codex / OpenClaw

仓库内置 8 套标准 [`skills/`](./skills/everyinfra-cli/SKILL.md)（`everyinfra-cli` / `agent-onboarding` / `xiaohongshu-data` / `youtube-transcript` / `douyin-tiktok-data` / `ecommerce-data-cli` / `reddit-x-research` / `web-markdown-crawler`），让你的编程 Agent 自动学会在终端用一行命令拉实时数据：

```bash
npx skills add everyinfra/everyinfra-cli
```

## 生产安全护栏与零安装只读远程 MCP

完整可运行示例与离线单测见 [`examples/budget-guard-and-readonly-mcp/`](./examples/budget-guard-and-readonly-mcp/)（CI 自动执行 [`tests/budget-guard-mcp.test.mjs`](./tests/budget-guard-mcp.test.mjs)）：

- **单次预算硬顶（`max_cost_usd`）**：顶层传 `max_cost_usd`，超预算直接返 `HTTP 422 max_cost_exceeded` 且不重试、**同步调用失败不收费**；
- **子 Key 美元封顶（`spend_limit_usd`）**：通过 `POST /api/v1/customer-keys`（`order_id`、`customer_id`、`spend_limit_usd`）为单机或 Agent 签发硬顶子密钥，随时 `POST /api/v1/customer-keys/{key_id}/disable` 一键吊销；
- **24 小时 `Idempotency-Key` 幂等重试**：应对瞬时 `429`/`502`/`503`/`504` 不重复扣费；
- **零安装远程只读 HTTPS MCP**：直连 `https://api.everyinfra.com/mcp`（中国大陆直连 `https://api-cn.everyinfra.com/mcp`），`10` 枚固定元工具经现网实测 **`9/10` 标 `readOnlyHint: true`、`10/10` 标 `destructiveHint: false`**，不触碰本机磁盘与 `.env`。运营主体：**EveryInfra LLC**。

## 相关链接

- **创建 API Key**：[https://everyinfra.com/app?ref=d1-cli-b1](https://everyinfra.com/app?ref=d1-cli-b1)
- **Agent Key 获取指南（`auth.md`）**：[https://everyinfra.com/auth.md](https://everyinfra.com/auth.md)
- **免 Key 紧凑目录 JSON**：[https://api.everyinfra.com/api/v1/social/catalog?compact=1](https://api.everyinfra.com/api/v1/social/catalog?compact=1)
- **完整接口文档（184 平台 / 1,914 能力）**：[https://everyinfra.com/en/docs?ref=d1-cli-b1](https://everyinfra.com/en/docs?ref=d1-cli-b1)
- **透明美元价格表**：[https://everyinfra.com/en/pricing?ref=d1-cli-b1](https://everyinfra.com/en/pricing?ref=d1-cli-b1)
- **Remote MCP 接入文档**：[https://everyinfra.com/en/mcp-server?ref=d1-cli-b1](https://everyinfra.com/en/mcp-server?ref=d1-cli-b1)


### Web Read / Map / Crawl (Firecrawl v1 410 替代 · `$0.69/1K`)
```bash
everyinfra read "https://everyinfra.com/en/docs"
everyinfra map "https://everyinfra.com" --num 20 --jsonl
everyinfra crawl "https://everyinfra.com/en/docs" "pricing and auth" --num 5
everyinfra search "AI agent frameworks" --tool web --num 5 --jsonl
```
