# Budget Guards (`max_cost_usd` / `spend_limit_usd`), `Idempotency-Key` (24h) & Zero-Install Read-Only Remote MCP

> **184 platforms / 1,914 structured Data & SEO/GEO APIs + 17 live AI search tools.** Pure pay-as-you-go USD from `$0.56 / 1K` calls. **Failed synchronous calls are not charged.** Operated by **EveryInfra LLC**.

Runnable, zero-dependency Node.js (`>= 18`) production safety reference covering four layers of agent spend & supply-chain defense:

1. **Per-Call Hard Cap (`max_cost_usd`)**: Lift `max_cost_usd` to the top-level JSON body of `POST /api/v1/social` (outside `params`). If an estimate exceeds your cap, the gateway rejects immediately with **`HTTP 422 max_cost_exceeded`** at **`$0.00`** cost—clients fail fast without retrying.
2. **Per-Key Hard USD Ceiling (`spend_limit_usd`)**: Mint isolated sub-keys for laptops, CI jobs, or end customers via **`POST /api/v1/customer-keys`** (`order_id`, `customer_id`, `spend_limit_usd`) and revoke instantly via `POST /api/v1/customer-keys/{key_id}/disable`.
3. **24-Hour `Idempotency-Key` Safe Retries**: Attach a stable UUID `Idempotency-Key` header so retries on transient `429`/`502`/`503`/`504` responses never double-charge within the 24-hour window.
4. **Zero-Install Remote Read-Only HTTPS MCP (`POST https://api.everyinfra.com/mcp`)**: Connect directly over HTTPS (`https://api.everyinfra.com/mcp` or China Mainland Direct `https://api-cn.everyinfra.com/mcp`) with zero local `npx`/`uvx` package installs—**10 fixed meta-tools** verified live as **`9/10` `readOnlyHint: true`** and **`10/10` `destructiveHint: false`**.

## Run Offline Unit Tests (`$0` spend)

```bash
npm test
```

## Quick Copy-Paste Snippets

### 1. Zero-Install Live Verification of Read-Only MCP Annotations (No Key Required)

```bash
curl -sS https://api.everyinfra.com/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}' \
| python3 -c 'import sys,json; ts=json.load(sys.stdin)["result"]["tools"]; ro=sum(t["annotations"]["readOnlyHint"] for t in ts); nd=sum(not t["annotations"]["destructiveHint"] for t in ts); print(f"tools={len(ts)} readOnly={ro}/{len(ts)} nonDestructive={nd}/{len(ts)}")'
```

### 2. Per-Key Hard USD Spend Cap (`POST /api/v1/customer-keys`)

```bash
curl -sS -X POST https://api.everyinfra.com/api/v1/customer-keys \
  -H "Authorization: Bearer $EVERYINFRA_MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"order_id":"create:cli-agent-01","customer_id":"cli-agent-01","spend_limit_usd":5}'
```

### 3. Node.js ESM Module Usage (`./budget_guard_mcp.mjs`)

```js
import {
  callWithMaxCostGuard,
  mintCappedCustomerKey,
  verifyReadOnlyMcpEndpoint,
} from "./budget_guard_mcp.mjs";

// 1) Verify live read-only MCP annotations (9/10 readOnlyHint=true, 10/10 destructiveHint=false)
const audit = await verifyReadOnlyMcpEndpoint();
console.log(audit);

// 2) Call structured data API with top-level max_cost_usd + 24h Idempotency-Key
const res = await callWithMaxCostGuard({
  platform: "xiaohongshu",
  action: "search",
  params: { keyword: "AI Agent", page: 1 },
  maxCostUsd: 0.05,
});

// 3) Mint an isolated $5.00 USD hard-capped key for an autonomous agent
const scoped = await mintCappedCustomerKey({
  orderId: "create:agent-worker-01",
  customerId: "agent-worker-01",
  spendLimitUsd: 5,
});
```

Links: [Remote MCP Guide](https://everyinfra.com/en/mcp-server?ref=d1-cli-sec-0102) · [Per-Key USD Spend Caps](https://everyinfra.com/en/customer-keys?ref=d1-cli-sec-0102) · [API Docs](https://everyinfra.com/en/docs?ref=d1-cli-sec-0102) · [Pricing (USD)](https://everyinfra.com/en/pricing?ref=d1-cli-sec-0102)
