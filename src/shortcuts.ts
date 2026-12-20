export const PLATFORM_ALIASES: Record<string, string> = {
  xhs: "xiaohongshu",
  rednote: "xiaohongshu",
  xiaohongshu: "xiaohongshu",
  yt: "youtube",
  youtube: "youtube",
  dy: "douyin",
  douyin: "douyin",
  pdd: "pinduoduo",
  pinduoduo: "pinduoduo",
  "1688": "alibaba1688",
  ali1688: "alibaba1688",
  alibaba1688: "alibaba1688",
  x: "twitter",
  twitter: "twitter",
  tt: "tiktok",
  tiktok: "tiktok",
  reddit: "reddit",
  bili: "bilibili",
  bilibili: "bilibili",
  amz: "amazon",
  amazon: "amazon",
  ig: "instagram",
  instagram: "instagram",
  li: "linkedin",
  linkedin: "linkedin",
  maps: "google_maps",
  gmaps: "google_maps",
  google_maps: "google_maps",
  tp: "trustpilot",
  trustpilot: "trustpilot",
  g2: "g2",
  fb: "facebook",
  facebook: "facebook",
  weibo: "weibo",
  zhihu: "zhihu",
  taobao: "taobao",
  jd: "jd",
  shopee: "shopee",
};

// Action aliases per platform (e.g. `everyinfra x transcript <url>` -> `twitter/video_transcript`)
export const ACTION_ALIASES: Record<string, Record<string, string>> = {
  twitter: {
    transcript: "video_transcript",
    tweets: "user_posts",
    user: "profile",
  },
  bilibili: {
    transcript: "subtitles",
  },
  reddit: {
    transcript: "post_transcript",
    subreddit: "subreddit_posts",
  },
  facebook: {
    transcript: "post_transcript",
  },
  pinduoduo: {
    subsidy: "subsidy_products",
    trending: "trending_searches",
    shop: "shop_info",
  },
};

// Verified primary positional parameter name for common (platform, action) pairs
const SPECIFIC_POSITIONAL_PARAM: Record<string, string> = {
  "pinduoduo:reviews": "product_id",
  "pinduoduo:shop_info": "shop_id",
  "xiaohongshu:profile": "user_id",
  "xiaohongshu:comments_batch": "urls",
  "tiktok:profile": "username",
  "twitter:profile": "username",
  "twitter:user_posts": "username",
  "twitter:post": "id",
  "reddit:subreddit_posts": "subreddit",
};

const ACTION_DEFAULT_PARAM: Record<string, string> = {
  search: "keyword",
  painpoint: "keyword",
  bestsellers: "keyword",
  transcript: "url",
  subtitles: "url",
  video_transcript: "url",
  post_transcript: "url",
  note: "url",
  video: "url",
  comments: "url",
  reviews: "url",
  profile: "url",
};

export function resolvePlatform(input: string): string {
  const key = input.trim().toLowerCase();
  return PLATFORM_ALIASES[key] ?? key;
}

export function resolveAction(platform: string, actionInput: string): string {
  const action = actionInput.trim().toLowerCase();
  return ACTION_ALIASES[platform]?.[action] ?? action;
}

export function inferPositionalParamName(platform: string, action: string): string | null {
  const exact = SPECIFIC_POSITIONAL_PARAM[`${platform}:${action}`];
  if (exact) return exact;
  return ACTION_DEFAULT_PARAM[action] ?? null;
}

export function coerceParamValue(raw: string): unknown {
  const trimmed = raw.trim();
  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
    const num = Number(trimmed);
    if (Number.isSafeInteger(num) || trimmed.includes(".")) return num;
  }
  if ((trimmed.startsWith("[") && trimmed.endsWith("]")) || (trimmed.startsWith("{") && trimmed.endsWith("}"))) {
    try {
      return JSON.parse(trimmed);
    } catch {
      return raw;
    }
  }
  return raw;
}
