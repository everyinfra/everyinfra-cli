#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline/promises";
import { fileURLToPath } from "node:url";
import { EveryInfraApiError, EveryInfraClient } from "./client.js";
import {
  AUTH_GUIDE_URL,
  COMPACT_CATALOG_URL,
  DOCS_URL,
  PREPAID_URL,
  PRICING_URL,
  SEARCH_ENDPOINT,
  SIGNUP_URL,
  SOCIAL_ENDPOINT,
  getCredentialsPath,
  resolveApiKey,
  resolveBaseUrl,
  saveCredentials,
} from "./config.js";
import { formatSuccessOutput } from "./format.js";
import {
  coerceParamValue,
  inferPositionalParamName,
  resolveAction,
  resolvePlatform,
} from "./shortcuts.js";

const VERSION = "0.1.3";

const SEARCH_URL_TOOLS = new Set(["read", "map", "crawl", "lens", "similar"]);
const SEARCH_TARGET_TOOLS = new Set(["harvest"]);

const RESERVED_FLAGS = new Set([
  "jsonl",
  "fields",
  "raw",
  "compact",
  "async",
  "param",
  "p",
  "json",
  "tool",
  "api-key",
  "base-url",
  "help",
  "h",
  "version",
  "v",
  "ref",
]);

const AGENT_SKILL_DIRS: Record<string, string> = {
  claude: ".claude/skills",
  cursor: ".cursor/skills",
  codex: ".codex/skills",
  windsurf: ".codeium/windsurf/skills",
  gemini: ".gemini/skills",
  antigravity: ".gemini/config/skills",
  amp: ".config/agents/skills",
  zed: ".config/zed/skills",
  hermes: ".hermes/skills",
  openclaw: ".openclaw/skills",
};

const AGENT_ALIASES: Record<string, string> = {
  "claude-code": "claude",
  ampcode: "amp",
  "hermes-agent": "hermes",
  "gemini-cli": "gemini",
};

export interface ParsedArgs {
  positionals: string[];
  jsonl: boolean;
  fields: string[];
  raw: boolean;
  compact: boolean;
  waitAsync: boolean;
  tool?: string;
  apiKey?: string;
  baseUrl?: string;
  ref?: string;
  help: boolean;
  version: boolean;
  params: Record<string, unknown>;
}

export function parseArgv(argv: string[]): ParsedArgs {
  const result: ParsedArgs = {
    positionals: [],
    jsonl: false,
    fields: [],
    raw: false,
    compact: false,
    waitAsync: true,
    help: false,
    version: false,
    params: {},
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--") {
      result.positionals.push(...argv.slice(i + 1));
      break;
    }
    if (arg === "-h" || arg === "--help") {
      result.help = true;
      continue;
    }
    if (arg === "-v" || arg === "--version") {
      result.version = true;
      continue;
    }
    if (arg === "--jsonl") {
      result.jsonl = true;
      continue;
    }
    if (arg === "--raw") {
      result.raw = true;
      continue;
    }
    if (arg === "--compact") {
      result.compact = true;
      continue;
    }
    if (arg === "--async") {
      result.waitAsync = false;
      continue;
    }
    if (arg === "--fields" && i + 1 < argv.length) {
      result.fields.push(
        ...argv[++i]
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      );
      continue;
    }
    if (arg.startsWith("--fields=")) {
      result.fields.push(
        ...arg
          .slice("--fields=".length)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      );
      continue;
    }
    if ((arg === "--param" || arg === "-p") && i + 1 < argv.length) {
      const kv = argv[++i];
      const eq = kv.indexOf("=");
      if (eq > 0) {
        const k = kv.slice(0, eq).trim();
        const v = kv.slice(eq + 1);
        result.params[k] = coerceParamValue(v);
      }
      continue;
    }
    if (arg.startsWith("--param=")) {
      const kv = arg.slice("--param=".length);
      const eq = kv.indexOf("=");
      if (eq > 0) {
        result.params[kv.slice(0, eq).trim()] = coerceParamValue(kv.slice(eq + 1));
      }
      continue;
    }
    if (arg === "--json" && i + 1 < argv.length) {
      const parsed = JSON.parse(argv[++i]) as Record<string, unknown>;
      Object.assign(result.params, parsed);
      continue;
    }
    if (arg.startsWith("--json=")) {
      const parsed = JSON.parse(arg.slice("--json=".length)) as Record<string, unknown>;
      Object.assign(result.params, parsed);
      continue;
    }
    if (arg === "--tool" && i + 1 < argv.length) {
      result.tool = argv[++i];
      continue;
    }
    if (arg.startsWith("--tool=")) {
      result.tool = arg.slice("--tool=".length);
      continue;
    }
    if (arg === "--api-key" && i + 1 < argv.length) {
      result.apiKey = argv[++i];
      continue;
    }
    if (arg.startsWith("--api-key=")) {
      result.apiKey = arg.slice("--api-key=".length);
      continue;
    }
    if (arg === "--base-url" && i + 1 < argv.length) {
      result.baseUrl = argv[++i];
      continue;
    }
    if (arg.startsWith("--base-url=")) {
      result.baseUrl = arg.slice("--base-url=".length);
      continue;
    }
    if (arg === "--ref" && i + 1 < argv.length) {
      result.ref = argv[++i];
      continue;
    }
    if (arg.startsWith("--ref=")) {
      result.ref = arg.slice("--ref=".length);
      continue;
    }

    // Dynamic pass-through flags like --sort latest or --limit=10
    if (arg.startsWith("--") && arg.length > 2) {
      const eq = arg.indexOf("=");
      if (eq > 2) {
        const key = arg.slice(2, eq);
        if (!RESERVED_FLAGS.has(key)) {
          result.params[key] = coerceParamValue(arg.slice(eq + 1));
          continue;
        }
      } else {
        const key = arg.slice(2);
        if (!RESERVED_FLAGS.has(key)) {
          const next = argv[i + 1];
          if (next !== undefined && !next.startsWith("--")) {
            result.params[key] = coerceParamValue(next);
            i++;
          } else {
            result.params[key] = true;
          }
          continue;
        }
      }
    }

    result.positionals.push(arg);
  }

  return result;
}

function printHelp(): void {
  const helpText = `EveryInfra CLI v${VERSION} — Cloud-native structured data for 156 platforms (1,595 APIs) & 17 web search/crawl tools
Zero local Chrome · Zero personal cookies · Zero account bans · Built for AI agents & CI

USAGE
  everyinfra <platform> <action> [value] [--param k=v] [--jsonl] [--fields a,b]
  everyinfra read <url>                     Extract clean Markdown/text from any URL ($0.69/1K; alias: scrape)
  everyinfra map <url> [--num 20]           List a site's URL structure fast ($0.69/1K)
  everyinfra crawl <url> [instructions]     Crawl multiple pages of a site ($0.69/1K)
  everyinfra search <query> [--tool web|deep|news|forum|scholar|semantic|shopping|places|crosscheck|harvest]
  everyinfra call <platform> <action> [--param k=v] [--json '{...}']
  everyinfra catalog [platform]             Browse 156 platforms & USD pricing (no key needed)
  everyinfra sandbox                        Mint a free instant sandbox trial key (no signup)
  everyinfra login [api_key]                Save API key to ~/.everyinfra/credentials.json
  everyinfra whoami                         Show current account balance & key status
  everyinfra skill [path|print]             Locate or print SKILL.md for Claude Code / Cursor

SHORTCUT EXAMPLES
  everyinfra read "https://everyinfra.com/en/docs"
  everyinfra map "https://everyinfra.com" --num 10 --jsonl
  everyinfra crawl "https://everyinfra.com/en/docs" "pricing and auth guides" --num 5
  everyinfra search "AI agent frameworks 2026" --tool web --num 5 --jsonl
  everyinfra xhs search "AI Agent" --fields title,likes,url --jsonl
  everyinfra yt transcript "https://www.youtube.com/watch?v=k8MffCphXJY"
  everyinfra douyin search "露营装备" --jsonl
  everyinfra pdd search "咖啡机" --fields title,price,sales --jsonl
  everyinfra 1688 search "蓝牙耳机" --jsonl
  everyinfra x search "claude code" --jsonl
  everyinfra tiktok search "standing desk" --jsonl
  everyinfra reddit search "claude code" --fields title,score,url --jsonl
  everyinfra reddit subreddit_posts LocalLLaMA --jsonl
  everyinfra bilibili subtitles "https://www.bilibili.com/video/BV1..."

FLAGS
  --jsonl               Emit one compact JSON object per record (ideal for jq & agents)
  --fields a,b,c        Project only selected fields (supports dot-paths)
  --param, -p k=v       Pass typed API parameter (repeatable) or use --<key> <val>
  --json '{...}'        Merge raw JSON object into request params
  --raw                 Output raw gateway JSON response
  --compact             Single-line JSON output
  --async               Return job_id immediately on HTTP 202 instead of polling
  --api-key <key>       Override EVERYINFRA_API_KEY / saved credentials

GET STARTED
  No-signup Bearer key ($10 USD):    ${PREPAID_URL} (or POST /api/v1/prepaid-keys via ${AUTH_GUIDE_URL})
  Instant sandbox trial (no signup):  everyinfra sandbox
  Free compact catalog (156 plats):  ${COMPACT_CATALOG_URL}
  Direct REST endpoints:             ${SOCIAL_ENDPOINT} (1688 slug: alibaba1688) | ${SEARCH_ENDPOINT} (17 tools)
  Console API key:                   ${SIGNUP_URL}
  Docs & USD Pricing ($0.56/1K+):    ${DOCS_URL}
`;
  process.stdout.write(helpText);
}

function emitMissingKeyError(): never {
  process.stdout.write(
    JSON.stringify(
      {
        ok: false,
        error: "missing_api_key",
        message: "Missing EVERYINFRA_API_KEY.",
        quick_start: {
          no_signup_prepaid_key: PREPAID_URL,
          agent_auth_guide: AUTH_GUIDE_URL,
          prepaid_keys_api: "https://api.everyinfra.com/api/v1/prepaid-keys",
          instant_sandbox_trial: "everyinfra sandbox",
          compact_catalog: COMPACT_CATALOG_URL,
          social_endpoint: SOCIAL_ENDPOINT,
          search_endpoint: SEARCH_ENDPOINT,
          create_api_key: SIGNUP_URL,
          pricing: PRICING_URL,
          docs: DOCS_URL,
        },
      },
      null,
      2
    ) + "\n"
  );
  process.stderr.write(
    `\nTip: Missing EVERYINFRA_API_KEY.\n` +
      `- Buy a Bearer key with no signup ($10 USD+): ${PREPAID_URL}\n` +
      `- Autonomous agent key flow (POST /api/v1/prepaid-keys): ${AUTH_GUIDE_URL}\n` +
      `- Free compact catalog (156 platforms, 1,595 APIs; 1688 slug: alibaba1688): ${COMPACT_CATALOG_URL}\n` +
      `- Instant sandbox trial key (no signup): \`everyinfra sandbox\`\n` +
      `- Console: ${SIGNUP_URL} (pay-as-you-go USD from $0.56/1K with per-key spend caps and RPM limits).\n`
  );
  process.exit(2);
}

function getBundledSkillPath(): string {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    path.resolve(here, "../skills/everyinfra-cli/SKILL.md"),
    path.resolve(here, "../SKILL.md"),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return candidates[0];
}

export interface RunCliOptions {
  fetchImpl?: typeof fetch;
  stdout?: (chunk: string) => void;
  stderr?: (chunk: string) => void;
}

export async function runCli(argv: string[], opts: RunCliOptions = {}): Promise<number> {
  const writeOut = opts.stdout ?? ((s: string) => { process.stdout.write(s); });
  const writeErr = opts.stderr ?? ((s: string) => { process.stderr.write(s); });
  const parsed = parseArgv(argv);

  if (parsed.version) {
    writeOut(`${VERSION}\n`);
    return 0;
  }
  if (parsed.help || parsed.positionals.length === 0) {
    printHelp();
    return 0;
  }

  const cmd = parsed.positionals[0].toLowerCase();
  const baseUrl = resolveBaseUrl(parsed.baseUrl);
  const apiKey = resolveApiKey(parsed.apiKey);
  const client = new EveryInfraClient({ apiKey, baseUrl, fetchImpl: opts.fetchImpl });

  if (cmd === "setup") {
    const rawAgent = String(parsed.params.agent ?? parsed.positionals[1] ?? "claude").toLowerCase();
    const dryRun = Boolean(parsed.params["dry-run"] || parsed.params.dryRun);
    const homeDir = String(parsed.params.home ?? process.env.EVERYINFRA_HOME ?? os.homedir());
    const requested = rawAgent === "all"
      ? Object.keys(AGENT_SKILL_DIRS)
      : rawAgent.split(",").map((s) => AGENT_ALIASES[s.trim()] ?? s.trim()).filter(Boolean);
    const unknown = requested.filter((a) => !(a in AGENT_SKILL_DIRS));
    if (unknown.length > 0) {
      writeOut(
        JSON.stringify(
          {
            ok: false,
            error: "unknown_agent",
            unknown,
            supported_agents: [...Object.keys(AGENT_SKILL_DIRS), "all"],
          },
          null,
          2
        ) + "\n"
      );
      return 2;
    }
    const here = path.dirname(fileURLToPath(import.meta.url));
    const skillsRoot = path.resolve(here, "../skills");
    const bundled = ["everyinfra-cli", "agent-onboarding"].filter((s) =>
      fs.existsSync(path.join(skillsRoot, s, "SKILL.md"))
    );
    const files: string[] = [];
    for (const agent of requested) {
      const baseDir = path.join(homeDir, AGENT_SKILL_DIRS[agent]);
      for (const skillName of bundled) {
        const destDir = path.join(baseDir, skillName);
        const destFile = path.join(destDir, "SKILL.md");
        if (!dryRun) {
          fs.mkdirSync(destDir, { recursive: true });
          fs.copyFileSync(path.join(skillsRoot, skillName, "SKILL.md"), destFile);
        }
        files.push(destFile);
      }
    }
    writeOut(
      JSON.stringify(
        {
          ok: true,
          command: "setup",
          dry_run: dryRun,
          agents: requested,
          skills_installed: bundled,
          files,
          mcp_endpoint: "https://api.everyinfra.com/mcp",
          auth_guide: AUTH_GUIDE_URL,
          compact_catalog: COMPACT_CATALOG_URL,
        },
        null,
        2
      ) + "\n"
    );
    return 0;
  }

  if (cmd === "skill") {
    const sub = (parsed.positionals[1] || "path").toLowerCase();
    const skillPath = getBundledSkillPath();
    if (sub === "print" || sub === "show") {
      writeOut(fs.readFileSync(skillPath, "utf8"));
      return 0;
    }
    writeOut(
      JSON.stringify(
        {
          ok: true,
          skill_path: skillPath,
          install_commands: {
            claude_code: "npx skills add everyinfra/everyinfra-cli",
            print_skill: "everyinfra skill print",
          },
        },
        null,
        2
      ) + "\n"
    );
    return 0;
  }

  if (cmd === "login") {
    let key = parsed.positionals[1] || parsed.apiKey || "";
    if (!key) {
      if (!process.stdin.isTTY) {
        writeOut(
          JSON.stringify({
            ok: false,
            error: "missing_key_argument",
            message: `Pass your API key: everyinfra login ei_live_... (get one at ${SIGNUP_URL})`,
          }) + "\n"
        );
        return 2;
      }
      const rl = readline.createInterface({ input: process.stdin, output: process.stderr });
      try {
        writeErr(`Create an API key at ${SIGNUP_URL}\n`);
        key = (await rl.question("Paste your EveryInfra API key (ei_...): ")).trim();
      } finally {
        rl.close();
      }
    }
    if (!key) {
      writeErr("Aborted: empty API key.\n");
      return 2;
    }
    const savedPath = saveCredentials({ apiKey: key, baseUrl, source: "login" });
    writeOut(
      JSON.stringify(
        {
          ok: true,
          saved_to: savedPath,
          key_prefix: key.slice(0, 8) + "...",
          docs: DOCS_URL,
        },
        null,
        2
      ) + "\n"
    );
    return 0;
  }

  if (cmd === "sandbox") {
    const res = await client.createSandboxToken(parsed.ref || "d1-cli-b1");
    const token =
      typeof res.token === "string"
        ? res.token
        : typeof res.api_key === "string"
          ? res.api_key
          : "";
    if (!token) {
      writeOut(JSON.stringify({ ok: false, error: "sandbox_token_unavailable", response: res }, null, 2) + "\n");
      return 1;
    }
    const savedPath = saveCredentials({ apiKey: token, baseUrl, source: "sandbox" });
    writeOut(
      JSON.stringify(
        {
          ok: true,
          mode: "sandbox",
          saved_to: savedPath,
          key_prefix: token.slice(0, 10) + "...",
          expires_at: res.expires_at ?? null,
          budget_usd: res.budget_usd ?? 0.05,
          next_steps: [
            'everyinfra xhs search "AI Agent" --fields title,likes,url --jsonl',
            'everyinfra yt transcript "https://www.youtube.com/watch?v=k8MffCphXJY"',
            `Upgrade anytime: ${SIGNUP_URL}`,
          ],
        },
        null,
        2
      ) + "\n"
    );
    return 0;
  }

  if (cmd === "catalog" || cmd === "platforms") {
    const filter = parsed.positionals[1] ? resolvePlatform(parsed.positionals[1]) : null;
    const cat = await client.getCatalog();
    if (filter) {
      const caps = (cat.capabilities || []).filter((c) => c.platform === filter);
      writeOut(
        formatSuccessOutput(
          { platform: filter, capability_count: caps.length },
          { data: caps },
          { jsonl: parsed.jsonl, fields: parsed.fields, raw: parsed.raw, compact: parsed.compact }
        ) + "\n"
      );
      return 0;
    }
    const counts: Record<string, number> = {};
    for (const c of cat.capabilities || []) {
      counts[c.platform] = (counts[c.platform] || 0) + 1;
    }
    const summary = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([platform, capabilities]) => ({ platform, capabilities }));
    writeOut(
      formatSuccessOutput(
        { platform_count: summary.length, capability_count: (cat.capabilities || []).length },
        { data: summary },
        { jsonl: parsed.jsonl, fields: parsed.fields, raw: parsed.raw, compact: parsed.compact }
      ) + "\n"
    );
    return 0;
  }

  if (cmd === "whoami" || cmd === "account") {
    if (!apiKey) emitMissingKeyError();
    const acc = await client.getAccount();
    writeOut(
      formatSuccessOutput(
        { credentials_file: getCredentialsPath() },
        acc,
        { jsonl: parsed.jsonl, fields: parsed.fields, raw: parsed.raw, compact: parsed.compact }
      ) + "\n"
    );
    return 0;
  }

  if (cmd === "read" || cmd === "scrape" || cmd === "map" || cmd === "crawl") {
    if (!apiKey) emitMissingKeyError();
    const tool = cmd === "scrape" ? "read" : cmd;
    const reqParams: Record<string, unknown> = { ...parsed.params };
    if (parsed.positionals[1] && !reqParams.url) {
      reqParams.url = parsed.positionals[1];
    }
    if (tool === "crawl" && parsed.positionals.length > 2 && !reqParams.instructions) {
      reqParams.instructions = parsed.positionals.slice(2).join(" ").trim();
    }
    if (!reqParams.url) {
      writeOut(
        JSON.stringify(
          {
            ok: false,
            error: "missing_url",
            message: `Expected: everyinfra ${cmd} <url>${tool === "crawl" ? " [instructions]" : ""}`,
          },
          null,
          2
        ) + "\n"
      );
      return 2;
    }
    const res = await client.search(tool, reqParams);
    writeOut(
      formatSuccessOutput(
        { command: cmd, tool },
        res,
        { jsonl: parsed.jsonl, fields: parsed.fields, raw: parsed.raw, compact: parsed.compact }
      ) + "\n"
    );
    return 0;
  }

  if (cmd === "search") {
    if (!apiKey) emitMissingKeyError();
    const tool = (parsed.tool || "web").toLowerCase();
    const queryArg = parsed.positionals.slice(1).join(" ").trim();
    const reqParams: Record<string, unknown> = { ...parsed.params };
    // Normalize legacy --query flag to gateway's strict `q` param when appropriate
    if ("query" in reqParams && !("q" in reqParams) && !SEARCH_URL_TOOLS.has(tool) && !SEARCH_TARGET_TOOLS.has(tool)) {
      reqParams.q = reqParams.query;
      delete reqParams.query;
    }
    if (queryArg) {
      if (SEARCH_URL_TOOLS.has(tool) && !reqParams.url) reqParams.url = queryArg;
      else if (SEARCH_TARGET_TOOLS.has(tool) && !reqParams.target) reqParams.target = queryArg;
      else if (!reqParams.q) reqParams.q = queryArg;
    }
    const res = await client.search(tool, reqParams);
    writeOut(
      formatSuccessOutput(
        { command: "search", tool },
        res,
        { jsonl: parsed.jsonl, fields: parsed.fields, raw: parsed.raw, compact: parsed.compact }
      ) + "\n"
    );
    return 0;
  }

  // Generic `everyinfra call <platform> <action> [value]` OR shortcut `everyinfra <platform> <action> [value]`
  let platformRaw: string;
  let actionRaw: string;
  let extraPositionals: string[];

  if (cmd === "call") {
    platformRaw = parsed.positionals[1] || "";
    actionRaw = parsed.positionals[2] || "";
    extraPositionals = parsed.positionals.slice(3);
  } else {
    platformRaw = parsed.positionals[0] || "";
    actionRaw = parsed.positionals[1] || "";
    extraPositionals = parsed.positionals.slice(2);
  }

  if (!platformRaw || !actionRaw) {
    writeOut(
      JSON.stringify(
        {
          ok: false,
          error: "invalid_arguments",
          message: "Expected: everyinfra <platform> <action> [value] [--param k=v]",
          hint: "Run `everyinfra catalog` to list all 156 platforms and 1,595 actions.",
        },
        null,
        2
      ) + "\n"
    );
    return 2;
  }

  if (!apiKey) emitMissingKeyError();

  const platform = resolvePlatform(platformRaw);
  const action = resolveAction(platform, actionRaw);
  const params: Record<string, unknown> = { ...parsed.params };

  if (extraPositionals.length > 0) {
    let paramName = inferPositionalParamName(platform, action);
    if (!paramName) {
      try {
        const cat = await client.getCatalog();
        const cap = (cat.capabilities || []).find((c) => c.platform === platform && c.action === action);
        if (cap?.required_params && cap.required_params.length > 0) {
          paramName = cap.required_params[0];
        }
      } catch {
        // fall back silently
      }
    }
    if (paramName && !(paramName in params)) {
      if (paramName === "urls") {
        params.urls = extraPositionals.flatMap((v) => v.split(",").map((s) => s.trim()).filter(Boolean));
      } else {
        params[paramName] = extraPositionals.join(" ");
      }
    }
  }

  const res = await client.callPlatform(platform, action, params, { waitAsync: parsed.waitAsync });
  writeOut(
    formatSuccessOutput(
      { platform, action },
      res,
      { jsonl: parsed.jsonl, fields: parsed.fields, raw: parsed.raw, compact: parsed.compact }
    ) + "\n"
  );
  return 0;
}

const isDirectRun =
  process.argv[1] &&
  (fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url)));

if (isDirectRun) {
  runCli(process.argv.slice(2))
    .then((code) => {
      if (code !== 0) process.exit(code);
    })
    .catch((err) => {
      if (err instanceof EveryInfraApiError) {
        process.stdout.write(
          JSON.stringify(
            {
              ok: false,
              status: err.status,
              error: err.message,
              details: err.payload ?? null,
              docs: DOCS_URL,
            },
            null,
            2
          ) + "\n"
        );
        process.exit(1);
      }
      process.stdout.write(
        JSON.stringify({ ok: false, error: String(err) }, null, 2) + "\n"
      );
      process.exit(1);
    });
}
