import crypto from "node:crypto";
import { DEFAULT_BASE_URL } from "./config.js";

const RETRYABLE_STATUS = new Set([429, 502, 503, 504]);

export interface ClientOptions {
  apiKey?: string | null;
  baseUrl?: string;
  timeoutMs?: number;
  maxRetries?: number;
  pollIntervalMs?: number;
  maxPollMs?: number;
  fetchImpl?: typeof fetch;
}

export interface CatalogCapability {
  platform: string;
  action: string;
  action_label?: string;
  mode?: string;
  price_usd?: number;
  required_params?: string[];
  optional_params?: string[];
  category?: string;
}

export interface CatalogResponse {
  platforms: string[];
  capabilities: CatalogCapability[];
}

export class EveryInfraApiError extends Error {
  status: number;
  payload: unknown;
  constructor(message: string, status: number, payload?: unknown) {
    super(message);
    this.name = "EveryInfraApiError";
    this.status = status;
    this.payload = payload;
  }
}

export class EveryInfraClient {
  readonly apiKey: string | null;
  readonly baseUrl: string;
  readonly timeoutMs: number;
  readonly maxRetries: number;
  readonly pollIntervalMs: number;
  readonly maxPollMs: number;
  private readonly fetchImpl: typeof fetch;

  constructor(opts: ClientOptions = {}) {
    this.apiKey = opts.apiKey ?? null;
    this.baseUrl = (opts.baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, "");
    this.timeoutMs = opts.timeoutMs ?? 60_000;
    this.maxRetries = opts.maxRetries ?? 3;
    this.pollIntervalMs = opts.pollIntervalMs ?? 2_000;
    this.maxPollMs = opts.maxPollMs ?? 120_000;
    this.fetchImpl = opts.fetchImpl ?? globalThis.fetch;
  }

  private buildHeaders(requireAuth: boolean, idempotencyKey?: string): Record<string, string> {
    const headers: Record<string, string> = {
      Accept: "application/json",
      "Content-Type": "application/json",
      "User-Agent": "@everyinfra/cli/0.1.3",
    };
    if (this.apiKey) {
      headers.Authorization = `Bearer ${this.apiKey}`;
    } else if (requireAuth) {
      throw new EveryInfraApiError(
        "Missing EVERYINFRA_API_KEY. Agent key guide: https://everyinfra.com/auth.md | Free compact catalog: https://api.everyinfra.com/api/v1/social/catalog?compact=1",
        401,
        {
          code: "missing_api_key",
          auth_guide: "https://everyinfra.com/auth.md",
          compact_catalog: "https://api.everyinfra.com/api/v1/social/catalog?compact=1",
        }
      );
    }
    if (idempotencyKey) {
      headers["Idempotency-Key"] = idempotencyKey;
    }
    return headers;
  }

  private async sleep(ms: number): Promise<void> {
    await new Promise((r) => setTimeout(r, ms));
  }

  async requestJson<T = Record<string, unknown>>(
    method: string,
    endpointPath: string,
    opts: { body?: unknown; requireAuth?: boolean; idempotencyKey?: string; waitAsync?: boolean } = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpointPath}`;
    const requireAuth = opts.requireAuth ?? true;
    const waitAsync = opts.waitAsync ?? true;
    const headers = this.buildHeaders(requireAuth, opts.idempotencyKey);

    for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeoutMs);
      let resp: Response;
      try {
        resp = await this.fetchImpl(url, {
          method,
          headers,
          body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
          signal: controller.signal,
        });
      } catch (err) {
        clearTimeout(timer);
        if (attempt < this.maxRetries) {
          await this.sleep(Math.min(1000 * 2 ** attempt, 8000));
          continue;
        }
        throw new EveryInfraApiError(`Network error calling ${endpointPath}: ${String(err)}`, 0);
      }
      clearTimeout(timer);

      if (RETRYABLE_STATUS.has(resp.status) && attempt < this.maxRetries) {
        const retryAfter = Number(resp.headers.get("retry-after") || "0");
        const delay = retryAfter > 0 ? retryAfter * 1000 : Math.min(1000 * 2 ** attempt, 8000);
        await this.sleep(delay);
        continue;
      }

      const rawText = await resp.text();
      let parsed: unknown;
      try {
        parsed = rawText ? JSON.parse(rawText) : {};
      } catch {
        parsed = { raw_text: rawText };
      }

      if (!resp.ok) {
        const detail =
          typeof parsed === "object" && parsed !== null && "detail" in parsed
            ? String((parsed as Record<string, unknown>).detail)
            : `HTTP ${resp.status}`;
        throw new EveryInfraApiError(detail, resp.status, parsed);
      }

      if (
        resp.status === 202 &&
        waitAsync &&
        typeof parsed === "object" &&
        parsed !== null &&
        "job_id" in parsed
      ) {
        const jobId = String((parsed as Record<string, unknown>).job_id);
        return (await this.pollJob(jobId)) as T;
      }

      return parsed as T;
    }

    throw new EveryInfraApiError(`Request failed after retries: ${endpointPath}`, 503);
  }

  async pollJob(jobId: string): Promise<Record<string, unknown>> {
    const deadline = Date.now() + this.maxPollMs;
    while (Date.now() < deadline) {
      const res = await this.requestJson<Record<string, unknown>>(
        "GET",
        `/api/v1/social/jobs/${encodeURIComponent(jobId)}`,
        { requireAuth: true, waitAsync: false }
      );
      const status = String(res.status || "").toLowerCase();
      if (
        status === "completed" ||
        status === "succeeded" ||
        status === "done" ||
        ("data" in res && !["pending", "queued", "running", "processing"].includes(status))
      ) {
        return res;
      }
      if (status === "failed" || status === "error" || status === "cancelled") {
        throw new EveryInfraApiError(`Async job ${jobId} ended with status '${status}'`, 500, res);
      }
      await this.sleep(this.pollIntervalMs);
    }
    throw new EveryInfraApiError(`Async job ${jobId} timed out after ${this.maxPollMs}ms`, 504);
  }

  async getCatalog(): Promise<CatalogResponse> {
    return this.requestJson<CatalogResponse>("GET", "/api/v1/social/catalog", { requireAuth: false });
  }

  async getAccount(): Promise<Record<string, unknown>> {
    return this.requestJson<Record<string, unknown>>("GET", "/api/v1/account", { requireAuth: true });
  }

  async createSandboxToken(ref = "d1-cli-b1"): Promise<Record<string, unknown>> {
    return this.requestJson<Record<string, unknown>>("POST", "/api/v1/sandbox/token", {
      requireAuth: false,
      body: { ref, client_name: "everyinfra-cli" },
    });
  }

  async callPlatform(
    platform: string,
    action: string,
    params: Record<string, unknown>,
    opts: { waitAsync?: boolean; idempotencyKey?: string } = {}
  ): Promise<Record<string, unknown>> {
    const p = encodeURIComponent(platform.trim());
    const a = encodeURIComponent(action.trim());
    return this.requestJson<Record<string, unknown>>("POST", `/api/v1/social/${p}/${a}`, {
      requireAuth: true,
      body: params,
      idempotencyKey: opts.idempotencyKey ?? crypto.randomUUID(),
      waitAsync: opts.waitAsync ?? true,
    });
  }

  async search(
    tool: string,
    params: Record<string, unknown>,
    opts: { idempotencyKey?: string } = {}
  ): Promise<Record<string, unknown>> {
    return this.requestJson<Record<string, unknown>>("POST", "/api/v1/search", {
      requireAuth: true,
      body: { tool: tool.trim(), ...params },
      idempotencyKey: opts.idempotencyKey ?? crypto.randomUUID(),
    });
  }
}
