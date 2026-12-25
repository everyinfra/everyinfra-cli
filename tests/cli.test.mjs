import assert from "node:assert/strict";
import test from "node:test";
import {
  EveryInfraClient,
  formatSuccessOutput,
  inferPositionalParamName,
  resolveAction,
  resolvePlatform,
} from "../dist/index.js";
import { parseArgv, runCli } from "../dist/cli.js";

test("platform & action alias resolution matches live catalog", () => {
  assert.equal(resolvePlatform("xhs"), "xiaohongshu");
  assert.equal(resolvePlatform("yt"), "youtube");
  assert.equal(resolvePlatform("pdd"), "pinduoduo");
  assert.equal(resolvePlatform("1688"), "alibaba1688");
  assert.equal(resolvePlatform("x"), "twitter");
  assert.equal(resolveAction("twitter", "transcript"), "video_transcript");
  assert.equal(resolveAction("bilibili", "transcript"), "subtitles");
  assert.equal(resolveAction("pinduoduo", "subsidy"), "subsidy_products");
  assert.equal(inferPositionalParamName("xiaohongshu", "search"), "keyword");
  assert.equal(inferPositionalParamName("youtube", "transcript"), "url");
  assert.equal(inferPositionalParamName("pinduoduo", "reviews"), "product_id");
  assert.equal(inferPositionalParamName("twitter", "profile"), "username");
  assert.equal(inferPositionalParamName("reddit", "profile"), "username");
  assert.equal(inferPositionalParamName("reddit", "user_posts"), "username");
  assert.equal(inferPositionalParamName("reddit", "user_comments"), "username");
  assert.equal(inferPositionalParamName("instagram", "profile"), "username");
  assert.equal(inferPositionalParamName("douyin", "profile"), "user_id");
  assert.equal(inferPositionalParamName("bilibili", "profile"), "user_id");
  assert.equal(inferPositionalParamName("trustpilot", "reviews"), "company");
  assert.equal(resolvePlatform("maps"), "google_maps_reviews");
  assert.equal(resolvePlatform("gmaps"), "google_maps_reviews");
  assert.equal(resolvePlatform("wb"), "wildberries");
  assert.equal(resolvePlatform("bmaps"), "baidu_maps");
  assert.equal(resolvePlatform("ta"), "tripadvisor");
  assert.equal(inferPositionalParamName("google_maps_reviews", "reviews"), "url");
  assert.equal(inferPositionalParamName("coupang", "product_detail"), "product_id");
  assert.equal(inferPositionalParamName("wildberries", "reviews"), "product_id");
  assert.equal(inferPositionalParamName("baidu_maps", "place_detail"), "place_id");
  assert.equal(inferPositionalParamName("tripadvisor", "reviews"), "url");
  assert.equal(inferPositionalParamName("unknown_platform", "profile"), null);
});

test("parseArgv supports --jsonl, --fields, --param, and dynamic flags", () => {
  const parsed = parseArgv([
    "xhs",
    "search",
    "AI Agent",
    "--fields",
    "title,likes,url",
    "--jsonl",
    "-p",
    "limit=5",
    "--sort",
    "latest",
  ]);
  assert.deepEqual(parsed.positionals, ["xhs", "search", "AI Agent"]);
  assert.equal(parsed.jsonl, true);
  assert.deepEqual(parsed.fields, ["title", "likes", "url"]);
  assert.equal(parsed.params.limit, 5);
  assert.equal(parsed.params.sort, "latest");
});

test("formatSuccessOutput projects fields and emits valid JSONL", () => {
  const payload = {
    data: {
      items: [
        { title: "Note A", likes: 120, url: "https://example.com/1", extra: "drop" },
        { title: "Note B", likes: 85, url: "https://example.com/2", extra: "drop" },
      ],
    },
  };
  const jsonl = formatSuccessOutput(
    { platform: "xiaohongshu", action: "search" },
    payload,
    { jsonl: true, fields: ["title", "likes"] }
  );
  const lines = jsonl.split("\n").map((l) => JSON.parse(l));
  assert.equal(lines.length, 2);
  assert.deepEqual(lines[0], { title: "Note A", likes: 120 });
  assert.deepEqual(lines[1], { title: "Note B", likes: 85 });

  const std = JSON.parse(
    formatSuccessOutput({ platform: "xiaohongshu", action: "search" }, payload, { fields: ["title"] })
  );
  assert.equal(std.ok, true);
  assert.deepEqual(std.data, [{ title: "Note A" }, { title: "Note B" }]);
});

test("EveryInfraClient retries 503 with Idempotency-Key and polls 202 async jobs", async () => {
  let calls = 0;
  const seenKeys = new Set();
  const mockFetch = async (url, init) => {
    calls++;
    const u = String(url);
    if (u.endsWith("/api/v1/social/tiktok/search")) {
      seenKeys.add(init.headers["Idempotency-Key"]);
      if (calls === 1) {
        return new Response(JSON.stringify({ detail: "transient" }), { status: 503 });
      }
      return new Response(JSON.stringify({ job_id: "job_42", status: "queued" }), { status: 202 });
    }
    if (u.endsWith("/api/v1/social/jobs/job_42")) {
      return new Response(
        JSON.stringify({ status: "completed", data: [{ title: "Clip 1", url: "https://tiktok.com/1" }] }),
        { status: 200 }
      );
    }
    return new Response("not found", { status: 404 });
  };

  const client = new EveryInfraClient({
    apiKey: "ei_test_key",
    pollIntervalMs: 5,
    fetchImpl: mockFetch,
  });
  const res = await client.callPlatform("tiktok", "search", { keyword: "ai" });
  assert.equal(res.status, "completed");
  assert.equal(seenKeys.size, 1);
  assert.equal(calls, 3);
});

test("runCli executes platform shortcut with injected stdout and mock fetch", async () => {
  const chunks = [];
  const mockFetch = async (url, init) => {
    if (String(url).endsWith("/api/v1/social/xiaohongshu/search")) {
      const body = JSON.parse(init.body);
      assert.equal(body.keyword, "AI Agent");
      return new Response(
        JSON.stringify({ data: { items: [{ title: "XHS Demo", likes: 99, url: "https://xhs.test/1" }] } }),
        { status: 200 }
      );
    }
    return new Response("{}", { status: 404 });
  };
  const code = await runCli(
    ["xhs", "search", "AI Agent", "--fields", "title,likes", "--jsonl", "--api-key", "ei_test"],
    { fetchImpl: mockFetch, stdout: (s) => chunks.push(s) }
  );
  assert.equal(code, 0);
  const out = JSON.parse(chunks.join("").trim());
  assert.deepEqual(out, { title: "XHS Demo", likes: 99 });
});

test("runCli supports Firecrawl v1 410 drop-in commands (read/scrape/map/crawl) and strict search 'q' param", async () => {
  const seen = [];
  const mockFetch = async (url, init) => {
    seen.push({ url: String(url), body: JSON.parse(init.body) });
    return new Response(JSON.stringify({ ok: true, data: { url: "https://example.com", text: "ok" } }), { status: 200 });
  };
  const sink = () => {};

  assert.equal(await runCli(["read", "https://example.com", "--api-key", "ei_test"], { fetchImpl: mockFetch, stdout: sink }), 0);
  assert.equal(await runCli(["scrape", "https://example.com", "--api-key", "ei_test"], { fetchImpl: mockFetch, stdout: sink }), 0);
  assert.equal(await runCli(["map", "https://example.com", "--num", "10", "--api-key", "ei_test"], { fetchImpl: mockFetch, stdout: sink }), 0);
  assert.equal(await runCli(["crawl", "https://example.com", "pricing docs", "--num", "5", "--api-key", "ei_test"], { fetchImpl: mockFetch, stdout: sink }), 0);
  assert.equal(await runCli(["search", "agent benchmarks", "--tool", "web", "--num", "3", "--api-key", "ei_test"], { fetchImpl: mockFetch, stdout: sink }), 0);

  assert.deepEqual(seen[0].body, { tool: "read", url: "https://example.com" });
  assert.deepEqual(seen[1].body, { tool: "read", url: "https://example.com" });
  assert.deepEqual(seen[2].body, { tool: "map", url: "https://example.com", num: 10 });
  assert.deepEqual(seen[3].body, { tool: "crawl", url: "https://example.com", instructions: "pricing docs", num: 5 });
  assert.deepEqual(seen[4].body, { tool: "web", q: "agent benchmarks", num: 3 });
});

test("runCli setup installs skills across all 10 coding agents (dry-run and real temp dir)", async () => {
  const os = await import("node:os");
  const fs = await import("node:fs");
  const path = await import("node:path");
  const chunks = [];
  const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), "ei-setup-test-"));
  try {
    const code = await runCli(["setup", "--agent", "all", "--home", tmpHome], {
      stdout: (s) => chunks.push(s),
    });
    assert.equal(code, 0);
    const out = JSON.parse(chunks.join(""));
    assert.equal(out.ok, true);
    assert.equal(out.agents.length, 10);
    assert.deepEqual(out.skills_installed, ["everyinfra-cli", "agent-onboarding"]);
    assert.equal(out.files.length, 20);
    assert.equal(out.auth_guide, "https://everyinfra.com/auth.md");
    assert.equal(fs.existsSync(path.join(tmpHome, ".hermes/skills/agent-onboarding/SKILL.md")), true);
    assert.equal(fs.existsSync(path.join(tmpHome, ".openclaw/skills/everyinfra-cli/SKILL.md")), true);
  } finally {
    fs.rmSync(tmpHome, { recursive: true, force: true });
  }
});
