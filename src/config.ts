import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export interface StoredCredentials {
  apiKey: string;
  baseUrl?: string;
  source?: "login" | "sandbox";
  updatedAt?: string;
}

export const DEFAULT_BASE_URL = "https://api.everyinfra.com";
export const SIGNUP_URL = "https://everyinfra.com/app?ref=d1-cli-b1&ui_locales=en";
export const PREPAID_URL = "https://everyinfra.com/en/prepaid?ref=d1-payfirst-cli-b1";
export const DOCS_URL = "https://everyinfra.com/en/docs?ref=d1-cli-b1";
export const PRICING_URL = "https://everyinfra.com/en/pricing?ref=d1-cli-b1";
export const AUTH_GUIDE_URL = "https://everyinfra.com/auth.md";
export const COMPACT_CATALOG_URL = "https://api.everyinfra.com/api/v1/social/catalog?compact=1";
export const SOCIAL_ENDPOINT = "https://api.everyinfra.com/api/v1/social";
export const SEARCH_ENDPOINT = "https://api.everyinfra.com/api/v1/search";

export function getConfigDir(): string {
  const custom = process.env.EVERYINFRA_CONFIG_DIR;
  if (custom && custom.trim()) return custom.trim();
  return path.join(os.homedir(), ".everyinfra");
}

export function getCredentialsPath(): string {
  return path.join(getConfigDir(), "credentials.json");
}

export function loadCredentials(): StoredCredentials | null {
  const file = getCredentialsPath();
  if (!fs.existsSync(file)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(file, "utf8")) as StoredCredentials;
    if (parsed && typeof parsed.apiKey === "string" && parsed.apiKey.trim()) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

export function saveCredentials(creds: StoredCredentials): string {
  const dir = getConfigDir();
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const file = getCredentialsPath();
  const payload: StoredCredentials = {
    ...creds,
    updatedAt: new Date().toISOString(),
  };
  fs.writeFileSync(file, JSON.stringify(payload, null, 2) + "\n", { mode: 0o600 });
  try {
    fs.chmodSync(file, 0o600);
  } catch {
    // ignore on platforms without POSIX chmod
  }
  return file;
}

export function resolveApiKey(flagKey?: string): string | null {
  if (flagKey && flagKey.trim()) return flagKey.trim();
  const envKey = process.env.EVERYINFRA_API_KEY;
  if (envKey && envKey.trim()) return envKey.trim();
  const stored = loadCredentials();
  if (stored?.apiKey) return stored.apiKey.trim();
  return null;
}

export function resolveBaseUrl(flagBaseUrl?: string): string {
  if (flagBaseUrl && flagBaseUrl.trim()) return flagBaseUrl.trim().replace(/\/+$/, "");
  const envUrl = process.env.EVERYINFRA_BASE_URL;
  if (envUrl && envUrl.trim()) return envUrl.trim().replace(/\/+$/, "");
  const stored = loadCredentials();
  if (stored?.baseUrl) return stored.baseUrl.trim().replace(/\/+$/, "");
  return DEFAULT_BASE_URL;
}
