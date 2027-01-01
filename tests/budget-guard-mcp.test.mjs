import assert from "node:assert/strict";
import test from "node:test";

import {
  BudgetGuardError,
  CHINA_DIRECT_BASE_URL,
  callWithMaxCostGuard,
  disableCustomerKey,
  mintCappedCustomerKey,
  verifyReadOnlyMcpEndpoint,
} from "../examples/budget-guard-and-readonly-mcp/budget_guard_mcp.mjs";

test("max_cost_usd sits top-level outside params and HTTP 422 max_cost_exceeded fails fast without retry", async () => {
  let calls = 0;
  let capturedBody = null;
  const mockFetch = async (_url, init) => {
    calls++;
    capturedBody = JSON.parse(init.body);
    return new Response(
      JSON.stringify({
        error: { code: "max_cost_exceeded", message: "Estimated $0.08 exceeds max_cost_usd=0.01" },
      }),
      { status: 422, headers: { "Content-Type": "application/json" } }
    );
  };

  await assert.rejects(
    () =>
      callWithMaxCostGuard({
        platform: "xiaohongshu",
        action: "comments_batch",
        params: { note_ids: ["n1", "n2"] },
        maxCostUsd: 0.01,
        apiKey: "test-key",
        maxRetries: 3,
        fetchImpl: mockFetch,
      }),
    (err) => {
      assert.ok(err instanceof BudgetGuardError);
      assert.equal(err.status, 422);
      assert.equal(err.code, "max_cost_exceeded");
      return true;
    }
  );
  assert.equal(calls, 1);
  assert.equal(capturedBody.max_cost_usd, 0.01);
  assert.equal(capturedBody.params.max_cost_usd, undefined);
});

test("Idempotency-Key (24h) is reused verbatim across transient 503 retries", async () => {
  const seenKeys = [];
  let calls = 0;
  const mockFetch = async (_url, init) => {
    calls++;
    seenKeys.push(init.headers["Idempotency-Key"]);
    if (calls === 1) {
      return new Response(JSON.stringify({ detail: "upstream timeout" }), { status: 503 });
    }
    return new Response(JSON.stringify({ ok: true, data: [{ id: "1" }] }), { status: 200 });
  };

  const res = await callWithMaxCostGuard({
    platform: "twitter",
    action: "search",
    params: { query: "mcp security" },
    maxCostUsd: 0.05,
    apiKey: "test-key",
    retryDelayMs: 1,
    fetchImpl: mockFetch,
  });

  assert.equal(res.attempts, 2);
  assert.equal(seenKeys.length, 2);
  assert.equal(seenKeys[0], seenKeys[1]);
  assert.ok(seenKeys[0].length >= 16);
});

test("POST /api/v1/customer-keys mints spend_limit_usd sub-key and supports instant disable", async () => {
  const requests = [];
  const mockFetch = async (url, init) => {
    requests.push({ url: String(url), method: init.method, body: init.body ? JSON.parse(init.body) : null });
    if (String(url).endsWith("/api/v1/customer-keys")) {
      return new Response(JSON.stringify({ key_id: "ck_demo_01", spend_limit_usd: 5 }), { status: 200 });
    }
    return new Response(JSON.stringify({ key_id: "ck_demo_01", status: "disabled" }), { status: 200 });
  };

  const created = await mintCappedCustomerKey({
    orderId: "create:dev-01",
    customerId: "dev-laptop-01",
    spendLimitUsd: 5,
    managementKey: "test-mgmt-key",
    fetchImpl: mockFetch,
  });
  assert.equal(created.key_id, "ck_demo_01");
  assert.equal(requests[0].body.spend_limit_usd, 5);
  assert.equal(requests[0].body.order_id, "create:dev-01");

  const disabled = await disableCustomerKey({
    keyId: "ck_demo_01",
    managementKey: "test-mgmt-key",
    fetchImpl: mockFetch,
  });
  assert.equal(disabled.status, "disabled");
  assert.ok(requests[1].url.endsWith("/api/v1/customer-keys/ck_demo_01/disable"));
});

test("verifyReadOnlyMcpEndpoint queries public /mcp and confirms 9/10 readOnlyHint & 10/10 non-destructive", async () => {
  const toolRoster = [
    ["everyinfra_list_capabilities", true],
    ["everyinfra_call_api", true],
    ["everyinfra_get_job", true],
    ["everyinfra_chat", true],
    ["everyinfra_search", true],
    ["everyinfra_get_account", true],
    ["everyinfra_list_requests", true],
    ["everyinfra_get_topup_link", true],
    ["everyinfra_create_ticket", false],
    ["everyinfra_get_ticket", true],
  ];
  let calledUrl = "";
  const mockFetch = async (url) => {
    calledUrl = String(url);
    return new Response(
      JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        result: {
          tools: toolRoster.map(([name, ro]) => ({
            name,
            annotations: { readOnlyHint: ro, destructiveHint: false },
          })),
        },
      }),
      { status: 200 }
    );
  };

  const audit = await verifyReadOnlyMcpEndpoint({ baseUrl: CHINA_DIRECT_BASE_URL, fetchImpl: mockFetch });
  assert.equal(calledUrl, "https://api-cn.everyinfra.com/mcp");
  assert.equal(audit.toolCount, 10);
  assert.equal(audit.readOnlyCount, 9);
  assert.equal(audit.nonDestructiveCount, 10);
});
