export interface FormatOptions {
  jsonl?: boolean;
  fields?: string[];
  raw?: boolean;
  compact?: boolean;
}

function getNestedValue(obj: unknown, dotPath: string): unknown {
  if (obj === null || typeof obj !== "object") return undefined;
  const parts = dotPath.split(".");
  let cur: unknown = obj;
  for (const part of parts) {
    if (cur === null || typeof cur !== "object") return undefined;
    cur = (cur as Record<string, unknown>)[part];
  }
  return cur;
}

export function projectFields(item: unknown, fields: string[]): unknown {
  if (!fields.length || item === null || typeof item !== "object") return item;
  const out: Record<string, unknown> = {};
  for (const f of fields) {
    const val = getNestedValue(item, f);
    if (val !== undefined) out[f] = val;
  }
  return out;
}

export function extractRecords(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === "object") {
    const rec = payload as Record<string, unknown>;
    const inner = "data" in rec ? rec.data : rec;
    if (Array.isArray(inner)) return inner;
    if (inner && typeof inner === "object") {
      const innerRec = inner as Record<string, unknown>;
      for (const key of [
        "items",
        "results",
        "records",
        "posts",
        "videos",
        "notes",
        "comments",
        "reviews",
        "products",
        "capabilities",
      ]) {
        if (Array.isArray(innerRec[key])) {
          return innerRec[key] as unknown[];
        }
      }
      return [inner];
    }
    return [inner];
  }
  return [payload];
}

export function formatSuccessOutput(
  meta: Record<string, unknown>,
  payload: unknown,
  opts: FormatOptions = {}
): string {
  const fields = opts.fields ?? [];

  if (opts.jsonl) {
    const items = extractRecords(payload).map((it) => (fields.length ? projectFields(it, fields) : it));
    return items.map((it) => JSON.stringify(it)).join("\n");
  }

  if (opts.raw) {
    return JSON.stringify(payload, null, opts.compact ? 0 : 2);
  }

  let dataOut: unknown =
    payload && typeof payload === "object" && "data" in (payload as Record<string, unknown>)
      ? (payload as Record<string, unknown>).data
      : payload;

  if (fields.length) {
    const records = extractRecords(payload);
    dataOut = records.map((it) => projectFields(it, fields));
  }

  const envelope = {
    ok: true,
    ...meta,
    data: dataOut,
  };
  return JSON.stringify(envelope, null, opts.compact ? 0 : 2);
}
