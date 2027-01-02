from __future__ import annotations

import json
import os
import pathlib
import signal
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid
from typing import Any, Dict, List, Optional, Tuple

VERSION = "0.1.8"
SEARCH_URL_TOOLS = {"read", "map", "crawl", "lens", "similar"}
SEARCH_TARGET_TOOLS = {"harvest"}
DEFAULT_BASE_URL = "https://api.everyinfra.com"
SIGNUP_URL = "https://everyinfra.com/app?utm_source=pypi&utm_medium=cli&utm_campaign=d1-cli-py&arm=b1&ui_locales=en"
DOCS_URL = "https://everyinfra.com/en/docs?utm_source=pypi&utm_medium=cli&utm_campaign=d1-cli-py&arm=b1"
PRICING_URL = "https://everyinfra.com/en/pricing?utm_source=pypi&utm_medium=cli&utm_campaign=d1-cli-py&arm=b1"
PREPAID_URL = "https://everyinfra.com/en/prepaid?ref=d1-payfirst-py-b1"
AUTH_GUIDE_URL = "https://everyinfra.com/auth.md"
COMPACT_CATALOG_URL = "https://api.everyinfra.com/api/v1/social/catalog?compact=1"
SOCIAL_ENDPOINT = "https://api.everyinfra.com/api/v1/social"
SEARCH_ENDPOINT = "https://api.everyinfra.com/api/v1/search"
RETRYABLE_CODES = {429, 502, 503, 504}

PLATFORM_ALIASES: Dict[str, str] = {
    "xhs": "xiaohongshu",
    "rednote": "xiaohongshu",
    "xiaohongshu": "xiaohongshu",
    "yt": "youtube",
    "youtube": "youtube",
    "dy": "douyin",
    "douyin": "douyin",
    "pdd": "pinduoduo",
    "pinduoduo": "pinduoduo",
    "1688": "alibaba1688",
    "ali1688": "alibaba1688",
    "alibaba1688": "alibaba1688",
    "x": "twitter",
    "twitter": "twitter",
    "tt": "tiktok",
    "tiktok": "tiktok",
    "reddit": "reddit",
    "bili": "bilibili",
    "bilibili": "bilibili",
    "amz": "amazon",
    "amazon": "amazon",
    "ig": "instagram",
    "instagram": "instagram",
    "li": "linkedin",
    "linkedin": "linkedin",
    "maps": "google_maps_reviews",
    "gmaps": "google_maps_reviews",
    "google_maps": "google_maps_reviews",
    "google_maps_reviews": "google_maps_reviews",
    "bmaps": "baidu_maps",
    "baidu_maps": "baidu_maps",
    "coupang": "coupang",
    "wb": "wildberries",
    "wildberries": "wildberries",
    "keeta": "keeta",
    "ta": "tripadvisor",
    "tripadvisor": "tripadvisor",
    "dcd": "dongchedi",
    "dongchedi": "dongchedi",
    "taptap": "taptap",
    "tieba": "tieba",
    "bhot": "baidu_hot",
    "baidu_hot": "baidu_hot",
    "douyu": "douyu",
    "huya": "huya",
    "fanqie": "fanqie",
    "weidian": "weidian",
    "taobao": "taobao",
    "jd": "jd",
    "shopee": "shopee",
    "weibo": "weibo",
    "zhihu": "zhihu",
    "tp": "trustpilot",
    "trustpilot": "trustpilot",
    "g2": "g2",
    "fb": "facebook",
    "facebook": "facebook",
}

ACTION_ALIASES: Dict[str, Dict[str, str]] = {
    "twitter": {"transcript": "video_transcript", "tweets": "user_posts", "user": "profile"},
    "bilibili": {"transcript": "subtitles"},
    "reddit": {"transcript": "post_transcript", "subreddit": "subreddit_posts"},
    "facebook": {"transcript": "post_transcript"},
    "pinduoduo": {"subsidy": "subsidy_products", "trending": "trending_searches", "shop": "shop_info"},
}

SPECIFIC_POSITIONAL_PARAM: Dict[str, str] = {
    "amazon:shop_info": "seller_id",
    "baidu_maps:place_detail": "place_id",
    "bilibili:profile": "user_id",
    "bilibili:user_posts": "user_id",
    "douyin:profile": "user_id",
    "coupang:category_products": "category_id",
    "coupang:product_detail": "product_id",
    "dongchedi:series_prices": "series_id",
    "douyin:user_posts": "user_id",
    "douyu:live_rooms": "category",
    "douyu:room_detail": "room_id",
    "facebook:post": "url",
    "facebook:user_posts": "url",
    "fanqie:book_detail": "book_id",
    "google_maps_reviews:business_listings": "category",
    "google_maps_reviews:contributor_reviews": "contributor",
    "google_maps_reviews:profile": "url",
    "google_maps_reviews:reviews": "url",
    "google_maps_reviews:search_suggest": "keyword",
    "huya:profile": "room_id",
    "instagram:post": "urls",
    "instagram:profile": "username",
    "instagram:user_posts": "username",
    "jd:reviews": "item_id",
    "jd:shop_info": "shop_id",
    "linkedin:post_detail": "url",
    "pinduoduo:reviews": "product_id",
    "pinduoduo:shop_info": "shop_id",
    "reddit:post_detail": "url",
    "reddit:profile": "username",
    "reddit:subreddit_posts": "subreddit",
    "reddit:user_comments": "username",
    "reddit:user_posts": "username",
    "shopee:shop_info": "shop",
    "taobao:product_detail": "url",
    "taobao:questions": "url",
    "taobao:reviews": "url",
    "taobao:shop": "shop",
    "taptap:app_detail": "app_id",
    "taptap:reviews": "app_id",
    "tieba:comments": "post_id",
    "tieba:forum_posts": "forum",
    "tiktok:profile": "username",
    "tiktok:user_videos": "username",
    "tripadvisor:attractions": "keyword",
    "tripadvisor:profile": "url",
    "tripadvisor:restaurants": "keyword",
    "tripadvisor:reviews": "url",
    "trustpilot:profile": "company",
    "trustpilot:reviews": "company",
    "twitter:comments": "id",
    "twitter:post": "id",
    "twitter:profile": "username",
    "twitter:user_posts": "username",
    "weibo:post_detail": "url",
    "weibo:profile": "user_id",
    "weibo:user_posts": "user_id",
    "weidian:product_detail": "item_id",
    "weidian:reviews": "item_id",
    "weidian:shop_info": "shop_id",
    "weidian:shop_products": "shop_id",
    "weibo:user_videos": "user_id",
    "wildberries:product_detail": "product_id",
    "wildberries:questions": "product_id",
    "wildberries:reviews": "product_id",
    "wildberries:seller_info": "seller_id",
    "xiaohongshu:comments_batch": "urls",
    "xiaohongshu:profile": "user_id",
    "xiaohongshu:reviews": "product_id",
    "xiaohongshu:user_posts": "user_id",
    "youtube:profile": "url",
    "youtube:user_posts": "url",
}

ACTION_DEFAULT_PARAM: Dict[str, str] = {
    "search": "keyword",
    "bestsellers": "keyword",
    "transcript": "url",
    "subtitles": "url",
    "video_transcript": "url",
    "post_transcript": "url",
    "note": "url",
    "video": "url",
    "comments": "url",
}


def _creds_path() -> pathlib.Path:
    base = os.environ.get("EVERYINFRA_CONFIG_DIR") or str(pathlib.Path.home() / ".everyinfra")
    return pathlib.Path(base) / "credentials.json"


def _load_creds() -> Dict[str, Any]:
    p = _creds_path()
    if not p.exists():
        return {}
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return {}


def _save_creds(api_key: str, base_url: str, source: str) -> str:
    p = _creds_path()
    p.parent.mkdir(parents=True, exist_ok=True)
    payload = {"apiKey": api_key, "baseUrl": base_url, "source": source}
    p.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    try:
        os.chmod(p, 0o600)
    except OSError:
        pass
    return str(p)


def _coerce(raw: str) -> Any:
    s = raw.strip()
    if s == "true":
        return True
    if s == "false":
        return False
    try:
        if "." in s:
            return float(s)
        return int(s)
    except ValueError:
        pass
    if (s.startswith("[") and s.endswith("]")) or (s.startswith("{") and s.endswith("}")):
        try:
            return json.loads(s)
        except Exception:
            pass
    return raw


def _request_json(
    method: str,
    base_url: str,
    endpoint: str,
    api_key: Optional[str] = None,
    body: Optional[Dict[str, Any]] = None,
    idempotency_key: Optional[str] = None,
    wait_async: bool = True,
    max_retries: int = 3,
) -> Dict[str, Any]:
    url = base_url.rstrip("/") + endpoint
    headers = {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "User-Agent": f"everyinfra-cli/{VERSION}",
    }
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"
    if idempotency_key:
        headers["Idempotency-Key"] = idempotency_key

    data_bytes = json.dumps(body).encode("utf-8") if body is not None else None
    for attempt in range(max_retries + 1):
        req = urllib.request.Request(url, data=data_bytes, headers=headers, method=method)
        try:
            with urllib.request.urlopen(req, timeout=60) as resp:
                status = resp.status
                raw = resp.read().decode("utf-8", errors="replace")
                parsed = json.loads(raw) if raw.strip() else {}
                if status == 202 and wait_async and isinstance(parsed, dict) and parsed.get("job_id"):
                    return _poll_job(base_url, str(parsed["job_id"]), api_key)
                return parsed if isinstance(parsed, dict) else {"data": parsed}
        except urllib.error.HTTPError as e:
            if e.code in RETRYABLE_CODES and attempt < max_retries:
                time.sleep(min(2**attempt, 8))
                continue
            err_body = e.read().decode("utf-8", errors="replace")
            try:
                err_json = json.loads(err_body)
            except Exception:
                err_json = {"raw_text": err_body}
            raise RuntimeError(json.dumps({"ok": False, "status": e.code, "error": err_json, "docs": DOCS_URL})) from e
        except urllib.error.URLError as e:
            if attempt < max_retries:
                time.sleep(min(2**attempt, 8))
                continue
            raise RuntimeError(json.dumps({"ok": False, "status": 0, "error": str(e)})) from e
    raise RuntimeError(json.dumps({"ok": False, "error": "request_failed"}))


def _poll_job(base_url: str, job_id: str, api_key: Optional[str]) -> Dict[str, Any]:
    deadline = time.monotonic() + 120.0
    while time.monotonic() < deadline:
        res = _request_json("GET", base_url, f"/api/v1/social/jobs/{urllib.parse.quote(job_id)}", api_key=api_key, wait_async=False)
        status = str(res.get("status", "")).lower()
        if status in {"completed", "succeeded", "done"} or ("data" in res and status not in {"pending", "queued", "running", "processing"}):
            return res
        if status in {"failed", "error", "cancelled"}:
            raise RuntimeError(json.dumps({"ok": False, "error": f"job_{status}", "details": res}))
        time.sleep(2.0)
    raise RuntimeError(json.dumps({"ok": False, "error": "job_timeout"}))


def _extract_records(payload: Any) -> List[Any]:
    if isinstance(payload, list):
        return payload
    if isinstance(payload, dict):
        inner = payload.get("data", payload)
        if isinstance(inner, list):
            return inner
        if isinstance(inner, dict):
            for k in ("items", "results", "records", "posts", "videos", "notes", "comments", "reviews", "products", "capabilities"):
                if isinstance(inner.get(k), list):
                    return inner[k]
            return [inner]
        return [inner]
    return [payload]


def _project(item: Any, fields: List[str]) -> Any:
    if not fields or not isinstance(item, dict):
        return item
    out: Dict[str, Any] = {}
    for f in fields:
        cur: Any = item
        for part in f.split("."):
            if isinstance(cur, dict) and part in cur:
                cur = cur[part]
            else:
                cur = None
                break
        if cur is not None:
            out[f] = cur
    return out


def _emit(meta: Dict[str, Any], payload: Any, jsonl: bool, fields: List[str], raw: bool, compact: bool) -> None:
    if jsonl:
        for rec in _extract_records(payload):
            print(json.dumps(_project(rec, fields), ensure_ascii=False))
        return
    indent = None if compact else 2
    if raw:
        print(json.dumps(payload, ensure_ascii=False, indent=indent))
        return
    data_out = payload.get("data", payload) if isinstance(payload, dict) else payload
    if fields:
        data_out = [_project(r, fields) for r in _extract_records(payload)]
    print(json.dumps({"ok": True, **meta, "data": data_out}, ensure_ascii=False, indent=indent))


def _parse_argv(argv: List[str]) -> Tuple[List[str], Dict[str, Any], Dict[str, Any]]:
    pos: List[str] = []
    flags: Dict[str, Any] = {"jsonl": False, "fields": [], "raw": False, "compact": False, "wait_async": True}
    params: Dict[str, Any] = {}
    i = 0
    while i < len(argv):
        a = argv[i]
        if a in ("-h", "--help"):
            flags["help"] = True
        elif a in ("-v", "--version"):
            flags["version"] = True
        elif a == "--jsonl":
            flags["jsonl"] = True
        elif a == "--raw":
            flags["raw"] = True
        elif a == "--compact":
            flags["compact"] = True
        elif a == "--async":
            flags["wait_async"] = False
        elif a == "--fields" and i + 1 < len(argv):
            i += 1
            flags["fields"].extend([s.strip() for s in argv[i].split(",") if s.strip()])
        elif a.startswith("--fields="):
            flags["fields"].extend([s.strip() for s in a.split("=", 1)[1].split(",") if s.strip()])
        elif a in ("--param", "-p") and i + 1 < len(argv):
            i += 1
            if "=" in argv[i]:
                k, v = argv[i].split("=", 1)
                params[k.strip()] = _coerce(v)
        elif a.startswith("--param="):
            kv = a.split("=", 1)[1]
            if "=" in kv:
                k, v = kv.split("=", 1)
                params[k.strip()] = _coerce(v)
        elif a == "--json" and i + 1 < len(argv):
            i += 1
            params.update(json.loads(argv[i]))
        elif a in ("--tool", "--api-key", "--base-url", "--ref") and i + 1 < len(argv):
            i += 1
            flags[a[2:].replace("-", "_")] = argv[i]
        elif a.startswith("--") and len(a) > 2:
            if "=" in a:
                k, v = a[2:].split("=", 1)
                params[k] = _coerce(v)
            else:
                k = a[2:]
                if i + 1 < len(argv) and not argv[i + 1].startswith("--"):
                    i += 1
                    params[k] = _coerce(argv[i])
                else:
                    params[k] = True
        else:
            pos.append(a)
        i += 1
    return pos, flags, params


def _missing_key() -> int:
    print(
        json.dumps(
            {
                "ok": False,
                "error": "missing_api_key",
                "message": "Missing EVERYINFRA_API_KEY.",
                "quick_start": {
                    "no_signup_prepaid_key": PREPAID_URL,
                    "prepaid_keys_api": "https://api.everyinfra.com/api/v1/prepaid-keys",
                    "instant_sandbox_trial": "everyinfra sandbox",
                    "auth_guide": AUTH_GUIDE_URL,
                    "compact_catalog": COMPACT_CATALOG_URL,
                    "social_endpoint": SOCIAL_ENDPOINT,
                    "search_endpoint": SEARCH_ENDPOINT,
                    "create_api_key": SIGNUP_URL,
                    "pricing": PRICING_URL,
                    "docs": DOCS_URL,
                },
            },
            indent=2,
        )
    )
    sys.stderr.write(
        f"\nTip: Missing EVERYINFRA_API_KEY.\n"
        f"- Buy a Bearer key with no signup ($10 USD+): {PREPAID_URL}\n"
        f"- Agent key flow (POST /api/v1/prepaid-keys): {AUTH_GUIDE_URL}\n"
        f"- Free compact catalog (183 platforms, 1,872 APIs; 1688 slug: alibaba1688): {COMPACT_CATALOG_URL}\n"
        f"- Instant 24h no-signup sandbox key (no signup): `everyinfra sandbox`\n"
        f"- Console: {SIGNUP_URL} (pay-as-you-go USD from $0.56/1K with per-key caps & RPM limits).\n"
    )
    return 2


def _bundled_skill_path() -> pathlib.Path:
    return pathlib.Path(__file__).resolve().parent / "SKILL.md"


def main(argv: Optional[List[str]] = None) -> int:
    # Handle pipe truncation (e.g. `| head -n 3`) cleanly without Python BrokenPipeError tracebacks
    if hasattr(signal, "SIGPIPE"):
        signal.signal(signal.SIGPIPE, signal.SIG_DFL)

    pos, flags, params = _parse_argv(sys.argv[1:] if argv is None else argv)
    if flags.get("version"):
        print(VERSION)
        return 0
    if flags.get("help") or not pos:
        print(
            f"EveryInfra CLI v{VERSION} — 183 platforms (1,872 cloud APIs) & 17 web read/map/crawl/search tools · 0 Chrome · 0 Cookies · 0 Account Bans\n"
            f"Usage: everyinfra <platform> <action> [value] [--jsonl] [--fields a,b]\n"
            f"       everyinfra read <url> | map <url> | crawl <url> [instructions] | search <query> [--tool web]\n"
            f"       everyinfra sandbox | login <key> | catalog [platform] | skill [path|print]\n"
            f"Agent key guide: {AUTH_GUIDE_URL} | Compact catalog: {COMPACT_CATALOG_URL}\n"
            f"Direct REST: {SOCIAL_ENDPOINT} (1688 slug: alibaba1688) | {SEARCH_ENDPOINT} (17 tools)\n"
            f"Docs: {DOCS_URL}"
        )
        return 0

    stored = _load_creds()
    base_url = (flags.get("base_url") or os.environ.get("EVERYINFRA_BASE_URL") or stored.get("baseUrl") or DEFAULT_BASE_URL).rstrip("/")
    api_key = flags.get("api_key") or os.environ.get("EVERYINFRA_API_KEY") or stored.get("apiKey")
    cmd = pos[0].lower()

    try:
        if cmd == "skill":
            sub = pos[1].lower() if len(pos) > 1 else "path"
            skill_path = _bundled_skill_path()
            if sub in ("print", "show"):
                sys.stdout.write(skill_path.read_text(encoding="utf-8"))
                return 0
            print(
                json.dumps(
                    {
                        "ok": True,
                        "skill_path": str(skill_path),
                        "install_commands": {
                            "claude_code": "npx skills add everyinfra/everyinfra-cli",
                            "print_skill": "everyinfra skill print",
                        },
                    },
                    indent=2,
                )
            )
            return 0
        if cmd == "login":
            key = pos[1] if len(pos) > 1 else (flags.get("api_key") or "")
            if not key:
                print(json.dumps({"ok": False, "error": "missing_key_argument", "docs": SIGNUP_URL}))
                return 2
            saved = _save_creds(key.strip(), base_url, "login")
            print(json.dumps({"ok": True, "saved_to": saved, "key_prefix": key[:8] + "..."}, indent=2))
            return 0

        if cmd == "sandbox":
            res = _request_json("POST", base_url, "/api/v1/sandbox/token", body={"ref": flags.get("ref") or "d1-cli-py-b1", "client_name": "everyinfra-cli-py"})
            tok = res.get("token") or res.get("api_key") or ""
            if not tok:
                print(json.dumps({"ok": False, "error": "sandbox_unavailable", "response": res}, indent=2))
                return 1
            saved = _save_creds(str(tok), base_url, "sandbox")
            print(json.dumps({"ok": True, "mode": "sandbox", "saved_to": saved, "key_prefix": str(tok)[:10] + "...", "budget_usd": res.get("budget_usd", 0.05)}, indent=2))
            return 0

        if cmd in ("catalog", "platforms"):
            cat = _request_json("GET", base_url, "/api/v1/social/catalog")
            caps = cat.get("capabilities", [])
            if len(pos) > 1:
                flt = PLATFORM_ALIASES.get(pos[1].lower(), pos[1].lower())
                matched = [c for c in caps if c.get("platform") == flt]
                _emit({"platform": flt, "capability_count": len(matched)}, {"data": matched}, flags["jsonl"], flags["fields"], flags["raw"], flags["compact"])
                return 0
            counts: Dict[str, int] = {}
            for c in caps:
                p = c.get("platform")
                if p:
                    counts[p] = counts.get(p, 0) + 1
            rows = [{"platform": k, "capabilities": v} for k, v in sorted(counts.items(), key=lambda x: -x[1])]
            _emit({"platform_count": len(rows), "capability_count": len(caps)}, {"data": rows}, flags["jsonl"], flags["fields"], flags["raw"], flags["compact"])
            return 0

        if cmd in ("whoami", "account"):
            if not api_key:
                return _missing_key()
            acc = _request_json("GET", base_url, "/api/v1/account", api_key=api_key)
            _emit({}, acc, flags["jsonl"], flags["fields"], flags["raw"], flags["compact"])
            return 0

        if cmd in ("read", "scrape", "map", "crawl"):
            if not api_key:
                return _missing_key()
            tool = "read" if cmd == "scrape" else cmd
            body: Dict[str, Any] = {"tool": tool, **params}
            if len(pos) > 1 and "url" not in body:
                body["url"] = pos[1]
            if tool == "crawl" and len(pos) > 2 and "instructions" not in body:
                body["instructions"] = " ".join(pos[2:]).strip()
            if not body.get("url"):
                print(json.dumps({"ok": False, "error": "missing_url", "hint": f"everyinfra {cmd} <url>"}))
                return 2
            res = _request_json("POST", base_url, "/api/v1/search", api_key=api_key, body=body, idempotency_key=str(uuid.uuid4()))
            _emit({"command": cmd, "tool": tool}, res, flags["jsonl"], flags["fields"], flags["raw"], flags["compact"])
            return 0

        if cmd == "search":
            if not api_key:
                return _missing_key()
            tool = (flags.get("tool") or "web").lower()
            q = " ".join(pos[1:]).strip()
            body = {"tool": tool, **params}
            if "query" in body and "q" not in body and tool not in SEARCH_URL_TOOLS and tool not in SEARCH_TARGET_TOOLS:
                body["q"] = body.pop("query")
            if q:
                if tool in SEARCH_URL_TOOLS and "url" not in body:
                    body["url"] = q
                elif tool in SEARCH_TARGET_TOOLS and "target" not in body:
                    body["target"] = q
                elif "q" not in body:
                    body["q"] = q
            res = _request_json("POST", base_url, "/api/v1/search", api_key=api_key, body=body, idempotency_key=str(uuid.uuid4()))
            _emit({"command": "search", "tool": tool}, res, flags["jsonl"], flags["fields"], flags["raw"], flags["compact"])
            return 0

        if cmd == "call":
            plat_raw = pos[1] if len(pos) > 1 else ""
            act_raw = pos[2] if len(pos) > 2 else ""
            extra = pos[3:]
        else:
            plat_raw = pos[0]
            act_raw = pos[1] if len(pos) > 1 else ""
            extra = pos[2:]

        if not plat_raw or not act_raw:
            print(json.dumps({"ok": False, "error": "invalid_arguments", "hint": "everyinfra <platform> <action> [value]"}))
            return 2
        if not api_key:
            return _missing_key()

        platform = PLATFORM_ALIASES.get(plat_raw.lower(), plat_raw.lower())
        action = ACTION_ALIASES.get(platform, {}).get(act_raw.lower(), act_raw.lower())
        req_params = dict(params)
        if extra:
            pname = SPECIFIC_POSITIONAL_PARAM.get(f"{platform}:{action}") or ACTION_DEFAULT_PARAM.get(action)
            if not pname:
                try:
                    cat = _request_json("GET", base_url, "/api/v1/social/catalog")
                    for c in cat.get("capabilities", []):
                        if c.get("platform") == platform and c.get("action") == action and c.get("required_params"):
                            pname = c["required_params"][0]
                            break
                except Exception:
                    pass
            if pname and pname not in req_params:
                if pname == "urls":
                    req_params["urls"] = [u.strip() for part in extra for u in part.split(",") if u.strip()]
                else:
                    req_params[pname] = " ".join(extra)

        res = _request_json(
            "POST",
            base_url,
            f"/api/v1/social/{urllib.parse.quote(platform)}/{urllib.parse.quote(action)}",
            api_key=api_key,
            body=req_params,
            idempotency_key=str(uuid.uuid4()),
            wait_async=flags["wait_async"],
        )
        _emit({"platform": platform, "action": action}, res, flags["jsonl"], flags["fields"], flags["raw"], flags["compact"])
        return 0
    except BrokenPipeError:
        try:
            sys.stdout.close()
        except Exception:
            pass
        return 0
    except RuntimeError as e:
        print(str(e))
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
