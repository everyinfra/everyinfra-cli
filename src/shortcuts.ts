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
  maps: "google_maps_reviews",
  gmaps: "google_maps_reviews",
  google_maps: "google_maps_reviews",
  google_maps_reviews: "google_maps_reviews",
  bmaps: "baidu_maps",
  baidu_maps: "baidu_maps",
  coupang: "coupang",
  wb: "wildberries",
  wildberries: "wildberries",
  keeta: "keeta",
  ta: "tripadvisor",
  tripadvisor: "tripadvisor",
  dcd: "dongchedi",
  dongchedi: "dongchedi",
  taptap: "taptap",
  tieba: "tieba",
  bhot: "baidu_hot",
  baidu_hot: "baidu_hot",
  douyu: "douyu",
  huya: "huya",
  fanqie: "fanqie",
  weidian: "weidian",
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
// Derived directly from live GET /api/v1/social/catalog?compact=1 (176 platforms / 1,818 capabilities).
const SPECIFIC_POSITIONAL_PARAM: Record<string, string> = {
  "amazon:shop_info": "seller_id",
  "baidu_maps:place_detail": "place_id",
  "bilibili:profile": "user_id",
  "bilibili:user_posts": "user_id",
  "coupang:category_products": "category_id",
  "coupang:product_detail": "product_id",
  "dongchedi:series_prices": "series_id",
  "douyin:profile": "user_id",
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
  "weidian:product_detail": "item_id",
  "weidian:reviews": "item_id",
  "weidian:shop_info": "shop_id",
  "weidian:shop_products": "shop_id",
  "weibo:post_detail": "url",
  "weibo:profile": "user_id",
  "weibo:user_posts": "user_id",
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
};

// Keep defaults strict so platform-specific actions like `profile` / `reviews`
// fall back to live catalog `required_params[0]` for unlisted platforms.
const ACTION_DEFAULT_PARAM: Record<string, string> = {
  search: "keyword",
  bestsellers: "keyword",
  transcript: "url",
  subtitles: "url",
  video_transcript: "url",
  post_transcript: "url",
  note: "url",
  video: "url",
  comments: "url",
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
