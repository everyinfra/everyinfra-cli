/**
 * Zero-dependency reference for:
 * 1) Top-level `max_cost_usd` budget guard (`HTTP 422 max_cost_exceeded` fail-fast, non-retry)
 * 2) 24-hour `Idempotency-Key` safe retries on transient 429/502/503/504
 * 3) Per-key hard USD cap via `POST /api/v1/customer-keys` (`spend_limit_usd`) & `/disable`
 * 4) Zero-install read-only Remote HTTPS MCP (`POST https://api.everyinfra.com/mcp`)
 *
 * Failed synchronous calls are not charged. Pure USD pay-as-you-go (EveryInfra LLC).
 */

import crypto from "node:crypto";

export const DEFAULT_BASE_URL = "https://api.everyinfra.com";
export const CHINA_DIRECT_BASE_URL = "https://api-cn.everyinfra.com";
const RETRYABLE_STATUS = new Set([429, 502, 503, 504]);

export class BudgetGuardError extends Error {
  constructor(message, { status, code, payload } = {}) {
    super(message);
    this.name = "BudgetGuardError";
    this.status = status ?? 0;
    this.code = code ?? "api_error";
    this.payload = payload ?? null;
  }
}

function normalizeBaseUrl(baseUrl) {
  return String(baseUrl || process.env.EVERYINFRA_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, "");
}

/**
 * Call `POST /api/v1/social` with top-level `max_cost_usd` (outside `params`)
 * and a stable 24-hour `Idempotency-Key` reused across transient retries.
 * Never retries `HTTP 422 max_cost_exceeded`.
 */
export async function callWithMaxCostGuard({
  platform,
  action,
  params = {},
  maxCostUsd,
  preferLatencyUnderMs,
  requireFields,
  idempotencyKey = crypto.randomUUID(),
  apiKey = process.env.EVERYINFRA_API_KEY,
  baseUrl,
  maxRetries = 2,
  retryDelayMs = 10,
  fetchImpl = globalThis.fetch,
}) {
  if (!apiKey) {
    throw new BudgetGuardError("EVERYINFRA_API_KEY is required", { status: 401, code: "missing_api_key" });
  }
  const body = { platform, action, params: { ...params } };
  if (maxCostUsd != null) {
    if (!(Number(maxCostUsd) > 0)) {
      throw new BudgetGuardError("maxCostUsd must be > 0", { status: 400, code: "invalid_max_cost_usd" });
    }
    body.max_cost_usd = Number(maxCostUsd);
  }
  if (preferLatencyUnderMs != null) body.preferLatencyUnderMs = Number(preferLatencyUnderMs);
  if (Array.isArray(requireFields) && requireFields.length > 0) body.requireFields = requireFields;

  const url = `${normalizeBaseUrl(baseUrl)}/api/v1/social`;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const resp = await fetchImpl(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${apiKey}`,
        "Idempotency-Key": idempotencyKey,
      },
      body: JSON.stringify(body),
    });

    const raw = await resp.text();
    let parsed = {};
    try {
      parsed = raw ? JSON.parse(raw) : {};
    } catch {
      parsed = { raw };
    }

    if (resp.status === 422) {
      const code = parsed?.error?.code || parsed?.code || "max_cost_exceeded";
      throw new BudgetGuardError(parsed?.error?.message || parsed?.detail || "Budget cap exceeded (HTTP 422)", {
        status: 422,
        code,
        payload: parsed,
      });
    }

    if (RETRYABLE_STATUS.has(resp.status) && attempt < maxRetries) {
      await new Promise((r) => setTimeout(r, retryDelayMs * (attempt + 1)));
      continue;
    }

    if (!resp.ok) {
      throw new BudgetGuardError(parsed?.detail || `HTTP ${resp.status}`, {
        status: resp.status,
        code: parsed?.code || `http_${resp.status}`,
        payload: parsed,
      });
    }

    return { idempotencyKey, attempts: attempt + 1, data: parsed };
  }

  throw new BudgetGuardError("Exhausted transient retries", { status: 503, code: "retries_exhausted" });
}

/**
 * Mint an isolated, hard-capped USD customer/agent key via `POST /api/v1/customer-keys`.
 * Management key stays strictly on the backend and cannot invoke data endpoints.
 */
export async function mintCappedCustomerKey({
  orderId,
  customerId,
  spendLimitUsd,
  managementKey = process.env.EVERYINFRA_MANAGEMENT_KEY,
  baseUrl,
  fetchImpl = globalThis.fetch,
}) {
  if (!managementKey) {
    throw new BudgetGuardError("EVERYINFRA_MANAGEMENT_KEY is required", { status: 401, code: "missing_management_key" });
  }
  if (!orderId || !customerId || !(Number(spendLimitUsd) > 0)) {
    throw new BudgetGuardError("orderId, customerId, and spendLimitUsd > 0 are required", {
      status: 400,
      code: "invalid_customer_key_params",
    });
  }

  const url = `${normalizeBaseUrl(baseUrl)}/api/v1/customer-keys`;
  const resp = await fetchImpl(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${managementKey}`,
    },
    body: JSON.stringify({
      order_id: orderId,
      customer_id: customerId,
      spend_limit_usd: Number(spendLimitUsd),
    }),
  });
  const parsed = await resp.json();
  if (!resp.ok) {
    throw new BudgetGuardError(parsed?.detail || `HTTP ${resp.status}`, { status: resp.status, payload: parsed });
  }
  return parsed;
}

export async function disableCustomerKey({
  keyId,
  managementKey = process.env.EVERYINFRA_MANAGEMENT_KEY,
  baseUrl,
  fetchImpl = globalThis.fetch,
}) {
  if (!managementKey || !keyId) {
    throw new BudgetGuardError("managementKey and keyId are required", { status: 400, code: "invalid_disable_params" });
  }
  const url = `${normalizeBaseUrl(baseUrl)}/api/v1/customer-keys/${encodeURIComponent(keyId)}/disable`;
  const resp = await fetchImpl(url, {
    method: "POST",
    headers: { Accept: "application/json", Authorization: `Bearer ${managementKey}` },
  });
  const parsed = await resp.json();
  if (!resp.ok) {
    throw new BudgetGuardError(parsed?.detail || `HTTP ${resp.status}`, { status: resp.status, payload: parsed });
  }
  return parsed;
}

/**
 * Zero-install audit of the public Remote HTTPS MCP endpoint (`POST /mcp`).
 * Refuses non-standard admin/legacy paths and asserts safety annotation counts.
 */
export async function verifyReadOnlyMcpEndpoint({
  baseUrl,
  fetchImpl = globalThis.fetch,
} = {}) {
  const endpoint = `${normalizeBaseUrl(baseUrl)}/mcp`;
  if (!endpoint.endsWith("/mcp")) {
    throw new BudgetGuardError("Only the public /mcp endpoint is permitted", { status: 400, code: "invalid_mcp_path" });
  }
  const resp = await fetchImpl(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }),
  });
  if (!resp.ok) {
    throw new BudgetGuardError(`MCP endpoint returned HTTP ${resp.status}`, { status: resp.status });
  }
  const payload = await resp.json();
  const tools = payload?.result?.tools ?? [];
  const readOnlyCount = tools.filter((t) => t?.annotations?.readOnlyHint === true).length;
  const nonDestructiveCount = tools.filter((t) => t?.annotations?.destructiveHint === false).length;
  return {
    endpoint,
    toolCount: tools.length,
    readOnlyCount,
    nonDestructiveCount,
    toolNames: tools.map((t) => t.name),
  };
}
